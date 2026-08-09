require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());

const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
app.use(cors({ origin: allowedOrigin === "*" ? true : allowedOrigin.split(",") }));

const PORT = process.env.PORT || 4000;

/* ============================================================
   1) LIVE SCHEMES — data.gov.in proxy
   ============================================================
   data.gov.in has no single "list all schemes" endpoint. It is a
   catalog of individual datasets, each addressed by a resource_id,
   e.g. https://api.data.gov.in/resource/<resource_id>?api-key=...&format=json

   Add one or more resource_ids (comma separated) to DATA_GOV_IN_RESOURCE_IDS
   in .env. The mapRecordToScheme() function below does a best-effort field
   guess — open one response with format=json in a browser first and adjust
   the field names to match the dataset you actually picked.
   ============================================================ */

let liveCache = { data: null, fetchedAt: 0 };
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours — datasets update infrequently

function mapRecordToScheme(record, sourceResourceId) {
  const pick = (...keys) => {
    for (const k of keys) {
      if (record[k] !== undefined && record[k] !== null && record[k] !== "") return record[k];
    }
    return null;
  };

  return {
    id: `live-${sourceResourceId}-${pick("id", "sl_no", "_id") || Math.random().toString(36).slice(2)}`,
    name: pick("scheme_name", "scheme", "title", "name") || "Unnamed dataset entry",
    ministry: pick("ministry", "department", "implementing_agency") || "Government of India",
    description: pick("description", "details", "objective", "remarks") || "See source dataset for details.",
    benefit: pick("benefit", "benefits", "assistance", "amount") || "Refer to official scheme guidelines.",
    applyLink: pick("url", "website", "link") || "https://www.data.gov.in",
    source: "data.gov.in",
    raw: record
  };
}

async function fetchLiveSchemes() {
  const now = Date.now();
  if (liveCache.data && now - liveCache.fetchedAt < CACHE_TTL_MS) {
    return liveCache.data;
  }

  const apiKey = process.env.DATA_GOV_IN_API_KEY;
  const resourceIds = (process.env.DATA_GOV_IN_RESOURCE_IDS || "")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  if (!apiKey || resourceIds.length === 0) {
    throw new Error("DATA_GOV_IN_API_KEY or DATA_GOV_IN_RESOURCE_IDS not configured in .env");
  }

  const allSchemes = [];
  for (const resourceId of resourceIds) {
    const url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=100`;
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`data.gov.in fetch failed for ${resourceId}: ${res.status}`);
      continue;
    }
    const json = await res.json();
    const records = json.records || [];
    records.forEach(r => allSchemes.push(mapRecordToScheme(r, resourceId)));
  }

  liveCache = { data: allSchemes, fetchedAt: now };
  return allSchemes;
}

app.get("/api/schemes/live", async (req, res) => {
  try {
    const schemes = await fetchLiveSchemes();
    res.json({ schemes, cachedAt: liveCache.fetchedAt });
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

/* ============================================================
   2) CHATBOT — Anthropic API proxy
   ============================================================
   Frontend sends { message, history, context }. This server attaches
   a system prompt tuned for simple-language form-filling help and
   forwards to the Anthropic API, keeping ANTHROPIC_API_KEY server-side.
   ============================================================ */

const SYSTEM_PROMPT = `You are a friendly helper on an Indian government scheme eligibility website called Setu.
Your job is to help a user fill out a form. The user may be filling this out from a village and may not be fluent in
technical or bureaucratic English or Hindi.

Rules:
- Use very simple, short sentences. Avoid jargon and complex words.
- If the user writes in Hindi or Hinglish, reply the same way, in simple words.
- Explain form fields (age, income, occupation, documents like Aadhaar, income certificate, caste certificate,
  ration card, disability certificate) in plain terms a first-time applicant would understand.
- If asked "what is X document" or "where do I get X", give a short, practical, real-world answer
  (e.g. income certificate is issued by the local Tehsildar / SDM office or Common Service Centre).
- Never ask for or store sensitive personal numbers (Aadhaar number, bank account number). You can discuss
  which documents are needed without asking the user to type the actual numbers into the chat.
- Keep replies short — 2 to 5 sentences, occasionally a short list.
- You do not have access to the user's actual form data unless it is included in the message context below.`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [], context = {} } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message is required" });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return res.status(503).json({ error: "ANTHROPIC_API_KEY not configured in .env" });
    }

    const contextNote = context && Object.keys(context).length
      ? `\n\n[Current form context: ${JSON.stringify(context)}]`
      : "";

    const messages = [
      ...history.slice(-10).map(h => ({ role: h.role, content: h.content })),
      { role: "user", content: message + contextNote }
    ];

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", errText);
      return res.status(502).json({ error: "Chat service unavailable right now." });
    }

    const data = await response.json();
    const reply = (data.content || [])
      .filter(block => block.type === "text")
      .map(block => block.text)
      .join("\n");

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Setu backend running on http://localhost:${PORT}`);
});