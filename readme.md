# Setu backend

A tiny Express server with two jobs:

1. `GET /api/schemes/live` — fetches scheme-related datasets from data.gov.in
   and serves them to the frontend, so your data.gov.in API key never sits
   in browser JavaScript.
2. `POST /api/chat` — proxies chat messages to the Anthropic API for the
   "help me fill this form" widget, so your Anthropic API key stays hidden too.

Both are required to be server-side: browsers cannot safely hold API keys —
anyone could open dev tools and steal them.

## Setup

```bash
cd server
npm install
cp .env.example .env
```

Then open `.env` and fill in:

- `DATA_GOV_IN_API_KEY` — free, from https://data.gov.in (sign up → My Account).
- `DATA_GOV_IN_RESOURCE_IDS` — data.gov.in doesn't have one endpoint for
  "all government schemes"; it's a catalog of many separate datasets. Search
  data.gov.in for scheme-relevant datasets (scholarship lists, pension
  disbursal data, PM-KISAN beneficiary counts, etc.), copy each dataset's
  `resource_id` from its API tab, and paste them here comma-separated.
- `ANTHROPIC_API_KEY` — from https://console.anthropic.com

Then run it:

```bash
npm start
```

The server listens on `http://localhost:4000` by default.

## Connecting the frontend

Open `../app.js` and check the `API_BASE` constant near the top — point it at
wherever you deploy this server (e.g. `http://localhost:4000` while
developing, or your real domain once deployed). If the backend isn't running
or isn't configured yet, the site still works — the live schemes section
shows a quiet fallback message and the chatbot tells the user it's
temporarily unavailable, instead of breaking the page.

## Adjusting the data.gov.in field mapping

Every dataset on data.gov.in has different column names. Open
`mapRecordToScheme()` in `server.js` — it guesses common field names
(`scheme_name`, `title`, `ministry`, `description`, ...). Fetch one resource
manually first:

```
https://api.data.gov.in/resource/<resource_id>?api-key=<key>&format=json
```

...look at the field names in the `records` array, and adjust the `pick(...)`
calls to match.

## Deploying

Any Node host works (Render, Railway, a VPS, etc.). Set the same environment
variables there, and set `ALLOWED_ORIGIN` to your real site's URL instead of
`*` once you're live.