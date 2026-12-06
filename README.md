# dastak — AI Cold Outreach for Indian Startups

An AI-assisted cold-emailing tool inspired by [Mapped](https://mpped.com), built specifically for reaching out to **founders of Indian startups** with **zero API keys**.

> **Assignment Safety Notice:** In assignment mode, `dastak` **never** sends emails to real founders. Real startup domains from the database are blocked at the API layer; the "Send test to self" flow delivers exclusively to your own test inbox via Nodemailer Ethereal.

## What It Does

1. **Add Your Background (`/`)** — Upload a PDF/TXT resume (parsed locally via `unpdf`) or choose a 1-click sample builder profile, add what you build outside work/college, and review the **"What Dastak read"** structured extraction card.
2. **Find the Right Founders** — Ranks **30 verified Indian startups & founders** (Seed/YC/Peak XV Surge to Growth across Bengaluru, Mumbai, Delhi NCR, Hyderabad, and Chennai) using an interpretable scoring model (Alma Mater, Past Companies, Stack Overlap, Communities, Sector, City).
3. **Review & Send (Split-Pane)** — Side-by-side email composer and founder/startup profile. Every email is grounded strictly in verified shared facts (`Shared Roots`, `Builder Pitch`, or `Concise Ask`), with optional local **Ollama** refinement, **Live DNS MX verification**, `.eml` export, and **Safe Test Send** via Ethereal SMTP.
4. **Track Outreach** — Pipeline tracker (`Drafted`, `Test Sent`, `Follow-up Due`, `Replied`) with notes, Ethereal preview links, and CSV export.

## Local Setup (Zero API Keys Required)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional: Local Open-Source LLM Refinement
If you run [Ollama](https://ollama.com) locally (`ollama run llama3.2`), check **Local Ollama** in Step 3 to refine drafts locally. If Ollama isn't running, Dastak seamlessly uses its deterministic grounded composer.

### Verify Startup Database & Live DNS MX
```bash
npm run verify-db
```

## Tech Stack
- **Frontend & APIs:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide Icons
- **Resume Parsing:** `unpdf` + deterministic entity/section extractor (`src/lib/resumeParser.ts`)
- **Matching & Grounding:** Weighted multi-signal ranker (`src/lib/matcher.ts`) & grounded composer (`src/lib/emailComposer.ts`)
- **Email & DNS Verification:** Node `dns/promises` (`resolveMx`) + `nodemailer` Ethereal test mailbox
- **Storage:** File-backed JSON store (`data/outreach-db.json` with `/tmp` fallback)
