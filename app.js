(() => {
  "use strict";

  /* ---------- Backend connection ----------
     Point this at your running server/ backend (see server/README.md).
     Leave as-is for local development with `npm start` in server/. */
  const API_BASE = "http://localhost:4000";

  /* ---------- Live / ongoing schemes ---------- */
  async function loadLiveSchemes() {
    const statusEl = document.getElementById("liveStatus");
    const listEl = document.getElementById("liveList");
    try {
      const res = await fetch(`${API_BASE}/api/schemes/live`);
      if (!res.ok) throw new Error("backend not configured");
      const { schemes } = await res.json();

      if (!schemes || !schemes.length) {
        statusEl.textContent = "No live schemes returned yet. Check server/.env configuration.";
        return;
      }

      listEl.innerHTML = "";
      schemes.slice(0, 12).forEach(s => {
        const card = document.createElement("article");
        card.className = "live-card";
        card.innerHTML = `
          <span class="live-badge">Live &middot; ${s.source || "data.gov.in"}</span>
          <h3 class="live-card-name">${s.name}</h3>
          <p class="live-card-ministry">${s.ministry || ""}</p>
          <p class="live-card-desc">${s.description || ""}</p>
        `;
        listEl.appendChild(card);
      });
    } catch (err) {
      statusEl.textContent = "Ongoing schemes need a backend connection to show here — see server/README.md to set one up.";
    }
  }
  loadLiveSchemes();

  /* ---------- Chat widget ---------- */
  const chatToggle = document.getElementById("chatToggle");
  const chatPanel = document.getElementById("chatPanel");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  let chatHistory = [];
  let chatOpen = false;

  chatToggle.addEventListener("click", () => {
    chatOpen = !chatOpen;
    chatPanel.hidden = !chatOpen;
    chatToggle.classList.toggle("open", chatOpen);
    chatToggle.setAttribute("aria-expanded", String(chatOpen));
    if (chatOpen) chatInput.focus();
  });

  function closeChat() {
    if (!chatOpen) return;
    chatOpen = false;
    chatPanel.hidden = true;
    chatToggle.classList.remove("open");
    chatToggle.setAttribute("aria-expanded", "false");
  }

  // Close on outside click so the panel can never sit on top of a form
  // button (like Next) and silently swallow the click.
  document.addEventListener("click", (ev) => {
    if (!chatOpen) return;
    if (chatPanel.contains(ev.target) || chatToggle.contains(ev.target)) return;
    closeChat();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeChat();
  });

  function addBubble(text, who) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${who}`;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
  }

  function currentFormContext() {
    const activeStep = document.querySelector(".form-step.active");
    return {
      currentStep: activeStep ? activeStep.querySelector(".step-legend")?.textContent : null
    };
  }

  chatForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;
    chatInput.value = "";
    addBubble(message, "user");
    chatHistory.push({ role: "user", content: message });
    const thinking = addBubble("Typing…", "bot thinking");

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: chatHistory.slice(-10),
          context: currentFormContext()
        })
      });
      if (!res.ok) throw new Error("chat backend unavailable");
      const data = await res.json();
      thinking.remove();
      addBubble(data.reply || "Sorry, I didn't get that.", "bot");
      chatHistory.push({ role: "assistant", content: data.reply || "" });
    } catch (err) {
      thinking.remove();
      addBubble("The help chat needs a backend connection to work — ask the site owner to set up server/ (see server/README.md).", "bot error");
    }
  });

  /* ---------- Seal decoration ---------- */
  const spokesGroup = document.querySelector(".seal-spokes");
  if (spokesGroup) {
    const cx = 50, cy = 50, rInner = 8, rOuter = 44;
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", cx + rInner * Math.cos(angle));
      line.setAttribute("y1", cy + rInner * Math.sin(angle));
      line.setAttribute("x2", cx + rOuter * Math.cos(angle));
      line.setAttribute("y2", cy + rOuter * Math.sin(angle));
      spokesGroup.appendChild(line);
    }
  }

  /* ---------- Populate states ---------- */
  const stateSelect = document.getElementById("state");
  INDIAN_STATES.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    stateSelect.appendChild(opt);
  });

  /* ---------- Scheme count in hero ---------- */
  document.getElementById("schemeCount").textContent = SCHEMES.length;

  /* ---------- Multi-step form ---------- */
  const form = document.getElementById("eligibilityForm");
  const steps = Array.from(form.querySelectorAll(".form-step"));
  const progressSteps = Array.from(document.querySelectorAll(".progress-step"));
  let currentStep = 1;

  function showStep(n) {
    steps.forEach(s => s.classList.toggle("active", Number(s.dataset.step) === n));
    progressSteps.forEach(p => {
      const stepNum = Number(p.dataset.step);
      p.classList.toggle("active", stepNum === n);
      p.classList.toggle("done", stepNum < n);
    });
    currentStep = n;
  }

  function validateStep(n) {
    const step = steps.find(s => Number(s.dataset.step) === n);
    const fields = step.querySelectorAll("input[required], select[required]");
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return false;
      }
    }
    return true;
  }

  form.querySelectorAll(".btn-next").forEach(btn => {
    btn.addEventListener("click", () => {
      if (validateStep(currentStep)) showStep(currentStep + 1);
    });
  });
  form.querySelectorAll(".btn-prev").forEach(btn => {
    btn.addEventListener("click", () => showStep(currentStep - 1));
  });

  /* ---------- Matching engine ---------- */
  function evaluateScheme(scheme, profile) {
    const e = scheme.eligibility;
    const reasons = [];
    let hardFail = false;

    // Age
    if (e.minAge != null || e.maxAge != null) {
      const min = e.minAge ?? 0, max = e.maxAge ?? 200;
      if (profile.age >= min && profile.age <= max) {
        reasons.push({ type: "ok", text: `Age ${profile.age} is within the required range (${e.minAge ?? "0"}–${e.maxAge ?? "no limit"}).` });
      } else {
        reasons.push({ type: "bad", text: `Age must be between ${e.minAge ?? "0"} and ${e.maxAge ?? "no limit"}.` });
        hardFail = true;
      }
    }

    // Gender
    if (e.gender && e.gender !== "any") {
      if (profile.gender === e.gender) {
        reasons.push({ type: "ok", text: `Open to ${e.gender} applicants.` });
      } else {
        reasons.push({ type: "bad", text: `Restricted to ${e.gender} applicants.` });
        hardFail = true;
      }
    }

    // Income
    if (e.maxIncome != null) {
      if (profile.income <= e.maxIncome) {
        reasons.push({ type: "ok", text: `Family income within ₹${e.maxIncome.toLocaleString("en-IN")} ceiling.` });
      } else {
        reasons.push({ type: "bad", text: `Family income must not exceed ₹${e.maxIncome.toLocaleString("en-IN")}.` });
        hardFail = true;
      }
    }

    // Occupation
    if (e.occupation && e.occupation !== "any") {
      if (e.occupation.includes(profile.occupation)) {
        reasons.push({ type: "ok", text: `Occupation matches (${profile.occupation}).` });
      } else {
        reasons.push({ type: "bad", text: `Meant for: ${e.occupation.join(", ")}.` });
        hardFail = true;
      }
    }

    // Area
    if (e.area && e.area !== "any") {
      if (e.area.includes(profile.area)) {
        reasons.push({ type: "ok", text: `Available in ${profile.area} areas.` });
      } else {
        reasons.push({ type: "bad", text: `Only available in: ${e.area.join(", ")}.` });
        hardFail = true;
      }
    }

    // State
    if (e.states && !e.states.includes("all") && !e.states.includes(profile.state)) {
      reasons.push({ type: "bad", text: `Not currently listed for ${profile.state}.` });
      hardFail = true;
    }

    // BPL
    if (e.bplRequired) {
      if (profile.bpl) {
        reasons.push({ type: "ok", text: "BPL / ration card requirement met." });
      } else {
        reasons.push({ type: "bad", text: "Requires a BPL / ration card." });
        hardFail = true;
      }
    }

    // Disability
    if (e.disabilityRequired) {
      if (profile.disability) {
        reasons.push({ type: "ok", text: "Certified disability requirement met." });
      } else {
        reasons.push({ type: "bad", text: "Requires a certified disability." });
        hardFail = true;
      }
    }

    // Documents
    const missingDocs = (e.requiredDocuments || []).filter(d => !profile.documents.includes(d));
    if (e.requiredDocuments && e.requiredDocuments.length) {
      if (missingDocs.length === 0) {
        reasons.push({ type: "ok", text: "All required documents are on hand." });
      } else {
        missingDocs.forEach(d => reasons.push({ type: "missing", text: `Missing document: ${docLabel(d)}.` }));
      }
    }

    let status = "eligible";
    if (hardFail) status = "ineligible";
    else if (missingDocs.length > 0) status = "partial";

    return { status, reasons };
  }

  function docLabel(value) {
    const el = document.querySelector(`#docGrid input[value="${value}"]`);
    return el ? el.parentElement.textContent.trim() : value;
  }

  /* ---------- Submit ---------- */
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    if (!validateStep(3)) return;

    const data = new FormData(form);
    const profile = {
      age: Number(data.get("age")),
      gender: data.get("gender"),
      state: data.get("state"),
      area: data.get("area"),
      category: data.get("category"),
      income: Number(data.get("income")),
      occupation: data.get("occupation"),
      disability: data.get("disability") === "on",
      bpl: data.get("bpl") === "on",
      documents: data.getAll("documents")
    };

    const results = SCHEMES.map(scheme => {
      const evalResult = evaluateScheme(scheme, profile);
      return { scheme, ...evalResult };
    });

    renderResults(results, profile);
    document.getElementById("results").hidden = false;
    document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Render results ---------- */
  let currentTab = "eligible";

  function renderResults(results, profile) {
    const eligible = results.filter(r => r.status === "eligible");
    const partial = results.filter(r => r.status === "partial");
    const ineligible = results.filter(r => r.status === "ineligible");

    document.getElementById("countEligible").textContent = eligible.length;
    document.getElementById("countPartial").textContent = partial.length;
    document.getElementById("countIneligible").textContent = ineligible.length;

    document.getElementById("resultsSummary").textContent =
      `Out of ${results.length} schemes checked, you're fully eligible for ${eligible.length}, ` +
      `and only a missing document away from ${partial.length} more.`;

    window._resultsData = { eligible, partial, ineligible };
    currentTab = eligible.length ? "eligible" : (partial.length ? "partial" : "ineligible");
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === currentTab));
    paintTab(currentTab);
  }

  function paintTab(tab) {
    const list = document.getElementById("resultsList");
    const items = window._resultsData[tab] || [];
    list.innerHTML = "";

    if (!items.length) {
      list.innerHTML = `<p class="empty-state">Nothing to show in this list.</p>`;
      return;
    }

    items.forEach(({ scheme, status, reasons }) => {
      const card = document.createElement("article");
      card.className = `scheme-card ${status}`;
      const statusLabel = status === "eligible" ? "Eligible" : status === "partial" ? "Missing document" : "Not eligible";

      card.innerHTML = `
        <div class="scheme-head">
          <div>
            <h3 class="scheme-name">${scheme.name}</h3>
            <span class="scheme-ministry">${scheme.ministry}</span>
          </div>
          <span class="status-pill ${status}">${statusLabel}</span>
        </div>
        <p class="scheme-desc">${scheme.description}</p>
        <p class="scheme-benefit"><b>Benefit:</b> ${scheme.benefit}</p>
        <ul class="scheme-reasons">
          ${reasons.map(r => `<li class="reason-${r.type === "ok" ? "ok" : r.type === "missing" ? "missing" : "bad"}">${r.text}</li>`).join("")}
        </ul>
      `;
      list.appendChild(card);
    });
  }

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      paintTab(btn.dataset.tab);
    });
  });

  document.getElementById("restartBtn").addEventListener("click", () => {
    document.getElementById("results").hidden = true;
    form.reset();
    showStep(1);
    document.getElementById("form").scrollIntoView({ behavior: "smooth", block: "start" });
  });

})();