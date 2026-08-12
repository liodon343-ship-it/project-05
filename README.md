# ICT Helpdesk

A self-help-first ICT support system:

1. **Assistant** — a person describes their problem in plain language. A keyword-matching
   bot scans the guide library and shows step-by-step fixes, each with a linked video
   walkthrough, before any ticket is created.
2. **Knowledge Base** — the same guides, browsable by category, for people who'd rather
   search than type a problem description.
3. **Submit a Ticket** — if the guided fix doesn't work, one click carries the problem
   description over into a ticket form addressed to the ICT unit.
4. **ICT Dashboard** — staff view for triaging tickets: filter by status, see priority
   and whether the person already tried self-help, update status inline.

Built with Next.js 16 (App Router) + Tailwind v4, zero external UI dependencies.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Tickets are stored in `data/tickets.json` during local dev.

## Deploy to Vercel

1. Push this project to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. Framework preset "Next.js" is
   auto-detected — no config needed.
3. Deploy.

That's it — the assistant and knowledge base work immediately with no setup.

### Persisting tickets in production (recommended)

Vercel's filesystem is read-only in production, so by default tickets are written to
`/tmp`, which is **not durable** — it can reset between deployments or serverless
instances. For real, shared persistence across everyone submitting tickets:

1. In your Vercel project, go to **Storage → Create Database → KV** (or connect an
   Upstash Redis database — same thing, a few clicks, free tier is enough for a
   helpdesk).
2. Vercel automatically adds the `KV_REST_API_URL` and `KV_REST_API_TOKEN` environment
   variables to your project.
3. Redeploy. No code changes needed — `lib/store.ts` already detects those variables
   and switches from the local file to KV automatically.

## Extending the assistant

The bot in `lib/matcher.ts` is intentionally simple: it scores guides in
`lib/kb-data.ts` by keyword overlap with what the person typed. To upgrade it to a real
LLM-powered assistant later, replace `matchArticles()` with a call to the Anthropic API
(or any model) that reads the same `KB_ARTICLES` list and returns the best-matching
article id(s) — the UI in `components/DiagnosticAssistant.tsx` doesn't need to change.

## Adding or editing guides

Edit `lib/kb-data.ts`. Each article needs:

- `keywords` — words/phrases the assistant matches against free-text problem descriptions
- `steps` — the fix, in order
- `videoQuery` — the guide links out to a YouTube search for this phrase (swap for a
  specific video URL once you've recorded or found one you trust)
- `icon` — one of the icons in `components/Icons.tsx`

## Securing the ICT Dashboard

`/dashboard` currently has no login — anyone with the link can view and update tickets.
Before sharing this beyond a trusted pilot group, put it behind auth (e.g.
`middleware.ts` checking a session, or Vercel's password protection on that route).
