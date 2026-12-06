# Methodology Doc — dastak (Cold-Emailing Tool for Indian Startups)

*Copy the sections below directly into a Google Doc (set sharing to "Anyone with the link can view"). All 9 headings below follow the exact required order.*

---

## 1. Approach

### The Problem as Understood
Cold outreach from students and early-career builders to startup founders usually fails for two reasons:
1. **Spray-and-pray generics**: Candidates send identical templates without tying their background to what the founder actually cares about.
2. **Hallucinated AI fluff**: Naive LLM wrappers invent fake praise or stretch tenuous connections, which founders spot within two seconds.

Inspired by **Mapped (`mpped.com`)**, the goal was to build a focused 4-step workflow for **Indian startups**:
1. **Extract structured facts** from a candidate's resume and short personal prompt (*"What Dastak read"*).
2. **Rank founders transparently** by concrete shared roots (alma mater, past companies, tech stack, communities, city, sector) rather than an opaque black-box score.
3. **Draft short, grounded emails** in a split-pane view alongside the founder's real career timeline and startup context, keeping the human in full control to edit before sending.
4. **Track outreach** from drafted to test-sent, follow-up, and replied.

### From Minimal Brief to Product
Rather than building a bloated CRM, I prioritized **end-to-end flow reliability, zero API-key friction, and strict truthfulness**:
- **Zero-key default**: Every core step (PDF parsing, fact extraction, ranking, email drafting, live DNS MX verification, and sandbox test-sending) runs locally or on free tiers with zero paid API keys.
- **Explicit grounding**: Every generated email lists the exact verified facts used (`Education overlap`, `Stack overlap`, `User proof point`), ensuring the tool never fabricates claims.
- **Assignment safety guardrail**: The test-send API explicitly blocks all startup domains in the database so real founders cannot be emailed accidentally during evaluation.

---

## 2. Data Sourcing

### How the Indian Startup Database Was Sourced
I built a curated, verified dataset of **30 Indian startups and their founders** (`src/data/indianStartups.ts`) sourced manually from public, terms-compliant directories and primary sources:
- **Accelerator directories**: Y Combinator public company directory (e.g., Rowboat Labs S24, Optifye.ai W25, SureBright S24, SigNoz W21, Razorpay W15, Decentro S20, Cashfree S17).
- **Seed & Venture announcements**: Peak XV Surge & early-stage public announcements (OnFinance AI, PowerUp Money, Bolna AI, Dodo Payments, Neysa).
- **Founder websites, engineering blogs, & alumni records**: Public founder bios, college alumni spotlights, and company press pages (e.g., Sarvam AI, Composio, SuprSend, Appsmith, Plane, Ultrahuman, Pixxel, Agnikul Cosmos, Sprinto, Rocketium, Smallcase, Jupiter, Jar, CRED, Zepto, Supertails, Kuku FM, Postman).

### How Startups Were Chosen
I selected startups I would genuinely want to work at as a founding/early-stage builder, balancing:
- **Stage diversity**: High-velocity Seed / YC / Surge teams (5–45 people) where a cold email to a founder directly unlocks a founding engineer/intern role, alongside iconic product-engineering benchmarks (Razorpay, Postman, CRED, Zepto, Pixxel).
- **Geographic spread**: Bengaluru, Mumbai, Delhi NCR, Hyderabad, and Chennai.
- **Sector mix**: AI & Agents, DevTools & Open Source, Fintech & Payments, Consumer & Health, SpaceTech & DeepTech, and B2B SaaS.

Each record stores verified fields only: founder name, role, startup, domain, city, stage, education, past companies, experience timeline, tech stack, communities, what they build, why work there, and source attribution. **No personal founder emails are scraped or stored.**

---

## 3. Email-Finding Method

### How Founder Emails Are Found (Permutations + Public Signals)
At early-stage Indian startups (5–100 employees), founder work emails overwhelmingly follow deterministic domain patterns. Rather than buying scraped lists, the production pipeline is:
1. **Domain Resolution**: Confirm the company's canonical email domain (e.g., `bolna.ai`, `composio.dev`, `signoz.io`).
2. **Public Source Check first (Free)**: Check founder personal sites, GitHub commit emails (on open-source repos like Composio, SigNoz, Plane, Appsmith, Rowboat), and public press/YC bios.
3. **Pattern Permutation**: Generate ranked B2B email candidates from `(first, last, domain)`:
   - `{first}@{domain}` (most common for <50-person Indian startups)
   - `{first}.{last}@{domain}`
   - `{f}{last}@{domain}`

### How Emails Are Verified (Live in the App + Production Pipeline)
1. **DNS MX Verification (Implemented Live in Dastak)**: Before testing any address, `POST /api/email/verify-mx` runs Node's `dns.resolveMx(domain)` to confirm the domain accepts mail and identify the mail provider (`Google Workspace`, `Microsoft 365`, `Zoho Mail`, etc.).
2. **SMTP Handshake / Catch-All Detection (Production Step)**:
   - Connect to the primary MX server on port 25 (`HELO` -> `MAIL FROM` -> `RCPT TO`) without sending a message (`QUIT` immediately).
   - First probe a random nonexistent mailbox (e.g., `zz-nonexistent-9x7@domain`) to detect **catch-all** domains; if rejected (`550`), test `{first}@{domain}` and `{first}.{last}@{domain}` for a `250 OK` response.
   - Note: Residential IPs and serverless platforms (like Vercel) block outbound port 25, so SMTP `RCPT TO` probing should run from a dedicated clean-reputation VPS or verification API, never from a browser or shared serverless IP.

### Cost per 1,000 Founders
- **Option A — Fully Frugal Self-Hosted Verification (~₹0–₹400 / $0–$5 per 1,000 founders)**:
  - GitHub public commit / personal site lookup + DNS MX check: **$0** (free DNS + GitHub API).
  - Self-hosted SMTP `RCPT TO` verifier on a single $5/month Hetzner/DigitalOcean VPS: handles 1,000+ verifications in minutes at **$0 marginal API cost** (rate-limited politely to avoid IP blacklisting).
  - Catch-all fallback (~20–30% of Google Workspace domains): fall back to `{first}@{domain}` or route to LinkedIn/X DM.
- **Option B — Low-Cost API Verification (~$3–$10 per 1,000 founders)**:
  - Use free pattern generation + DNS MX filtering first (eliminates dead domains for $0), then send only non-catch-all candidates to a pay-as-you-go verifier like **ZeroBounce / MillionVerifier / Hunter Bulk** (~$0.003–$0.01 per verification = **$3–$10 per 1,000 founders**).

---

## 4. Matching and Personalisation

### Transparent Hybrid Ranking
`src/lib/matcher.ts` ranks all 30 founders against the extracted `UserBackground` using an interpretable weighted scoring model (normalized to 1–99%):
- **Alma Mater Match (+28 exact campus, +14 alumni network)**: Exact match (e.g., `IIT Delhi` <-> `IIT Delhi`) or shared network (`IIT`, `NIT`, `BITS`).
- **Past Company Overlap (+24)**: Shared prior employer/internship (e.g., `BrowserStack`, `Razorpay`, `Zomato`, `Atlassian`, `Cashfree`).
- **Skill & Tech Stack Overlap (+6 per shared skill, capped at +28)**: Direct overlap between extracted CV stack (`TypeScript`, `Voice AI`, `Go`, `ClickHouse`, `PyTorch`, etc.) and the startup's engineering stack.
- **Community & Interest Overlap (+6 per match, capped at +16)**: Shared ecosystems (`Open Source`, `Y Combinator`, `Fintech`, `Indie Hackers`, `Observability`).
- **Sector Fit (+12)** & **City Match (+9)** + **Early-Stage Affinity (+4 Seed / +2 Series A)**.

Every row displays the single strongest **`Connection`** badge (just like Mapped) and an explainable summary.

### Keeping Emails True and Personal
To prevent hallucinated claims:
- **Fact Extraction First**: `src/lib/resumeParser.ts` extracts verified tokens and action-oriented bullet highlights before drafting.
- **Grounded Slot Composition**: `src/lib/emailComposer.ts` composes drafts strictly from verified overlaps (`groundingFacts[]`) across three selectable tones (`Shared Roots`, `Builder Pitch`, `Concise Ask`).
- **Optional Local LLM Polish**: If the user runs **Ollama** locally (`127.0.0.1:11434`), they can opt into local open-source refinement (`llama3.2`) via a strict JSON prompt that forbids adding any unverified metrics or companies.
- **Human-in-the-Loop**: No email is ever sent automatically; the split-pane editor requires user review and explicit confirmation.

---

## 5. Tools and AI Used

- **Agentic Coding & Engineering**: Built using AI pair-programming (Antigravity) for rapid UI prototyping, TypeScript API scaffolding, and dataset verification.
- **Web Research**: Public startup, YC batch, and founder education/career verification via search grounding.
- **Open-Source / Free Runtime Libraries**:
  - `unpdf` for zero-key PDF resume text extraction.
  - `nodemailer` + **Ethereal Email** (`createTestAccount()`) for zero-key, zero-API-key real SMTP test delivery with live web message previews.
  - Node built-in `dns/promises` for live DNS MX verification.
  - Optional **Ollama** (`llama3.2` / `qwen2.5`) for 100% local open-source LLM draft polishing.

---

## 6. Tech Stack and Architecture

- **Framework**: **Next.js 15 (App Router) + TypeScript + Tailwind CSS**
  - Chosen so frontend UI, resume parsing, matching, DNS verification, and test email APIs live in one cohesive, zero-config repository (`npm install && npm run dev`).
- **Design System**: Inspired directly by `mpped.com` — `Instrument Serif` display headings paired with `Plus Jakarta Sans` UI, atmospheric cerulean-to-apricot sky gradients, crisp white elevated cards, cobalt blue primary accents, and a deep midnight-navy footer.
- **API Endpoints**:
  - `POST /api/resume/parse`: Extracts text from uploaded PDF/TXT or pasted CV and structures facts.
  - `POST /api/match`: Ranks the 30-startup pool against the user profile.
  - `POST /api/email/generate`: Produces grounded email drafts (with optional local Ollama refinement).
  - `POST /api/email/verify-mx`: Performs live DNS MX lookup and generates email pattern permutations.
  - `POST /api/email/test-send`: Blocks real founder domains, sends safe test email via Ethereal SMTP, and updates pipeline status.
  - `GET / POST /api/outreach`: Persists pipeline state to `data/outreach-db.json` (with `/tmp` fallback for read-only serverless hosting).

---

## 7. Costs

### Current Running Cost: ₹0 / $0
- **Hosting**: Free tier on Vercel / Render / local `npm run dev`.
- **Database**: Curated TypeScript dataset + local JSON store (`$0`).
- **Resume Parsing & Matching**: Local deterministic engine (`$0`).
- **DNS MX Check**: Standard Node DNS lookup (`$0`).
- **Test Email Sending**: Nodemailer Ethereal disposable SMTP (`$0`).
- **Optional LLM Polish**: Local Ollama (`$0`).

### Cost at Scale (e.g., 10,000 Active Candidates / Month)
- **Database & Auth**: Supabase / Neon Postgres free-to-Pro tier (~$25/mo) + `pgvector` for semantic CV-to-startup embeddings.
- **LLM Drafting (Open-Source Hosted)**: Self-hosted or serverless open-weight models (`Llama 3.1 8B` / `Qwen 2.5 7B` via Groq/Together/vLLM at ~$0.05–$0.10 per 1M tokens) -> ~50,000 personalized drafts/month costs **<$5/month**.
- **Email Verification**: Self-hosted VPS SMTP checker + fallback API for catch-all resolution -> **~$5–$15 per 1,000 new founders added** (one-time per founder, cached across all users!).
- **Sending**: OAuth2 directly through the user's own **Gmail / Microsoft 365** account (like Mapped does), costing **$0 in transactional email fees** and maximizing deliverability.

---

## 8. Limitations and Trade-offs

1. **Deterministic Parser vs. LLM Extraction**: Using regex/dictionary entity extraction works offline with zero API keys, but can miss unusual college names, non-standard resume layouts, or scanned-image PDFs (which require OCR).
2. **Sample Size (30 Startups vs. 20,000+)**: Per the brief, I prioritized a deeply verified 30-startup Indian sample with real alma maters, prior employers, and domains over scraping thousands of noisy, unverified LinkedIn records.
3. **DNS MX Check Only (No Port-25 SMTP Probe in App)**: Web apps deployed on serverless/residential networks cannot reliably probe port 25 `RCPT TO`, so the live app verifies domain mail readiness (MX records + mail provider) rather than individual mailbox existence.
4. **JSON File Persistence**: Replacing Postgres with `data/outreach-db.json` makes local setup effortless (`npm run dev`), though multi-user production deployment would migrate this cleanly to Postgres.
5. **No Real Founder Sending**: Intentionally restricted to Ethereal/self-test sending to respect the assignment rules.

---

## 9. Beyond the Product (Brownie Points)

If I were the founder or product owner taking this from a weekend assignment to a breakout product in India:

1. **Automated "Proof-of-Work" Attachments Instead of Just Resumes**:
   Founders ignore generic PDF resumes, but reply fast to builders who show work. I would add a **"1-Click Startup Teardown / Micro-Project Idea"** generator that inspects the startup's public product/GitHub/changelog and suggests a concrete 2-hour prototype or bugfix the candidate can attach.
2. **Warm-Path & Second-Degree Graph Discovery**:
   Beyond direct alma mater matches, map *shared communities* (same hackathon, same open-source repo contributors, same campus club seniors currently working at the startup as Engineers #3–#10). Often emailing an **early engineer or chief of staff** gets 3x higher response rates than emailing the CEO alone.
3. **Live Hiring & Signal Triggers ("Why Now")**:
   Rank startups not just by static fit, but by *recency signals*: raised a Seed/Surge round in the last 30 days, founder tweeted "hiring founding engineers", or merged a major product launch on Product Hunt/X.
4. **Gmail/Outlook OAuth + Smart Follow-Up Cadence**:
   Like Mapped, send natively from the candidate's own Gmail/Outlook with zero branding, auto-schedule a polite 1-sentence 4-day bump if unanswered, and auto-pause the sequence the moment a reply hits the inbox.
5. **Engineering for Scale**:
   - **Shared Verified Startup Knowledge Graph**: Verify each founder email once via an async worker queue (BullMQ + Redis + clean-IP SMTP worker), cache verification TTL for 60 days, and amortize email-finding cost across all users to near **$0.001 per user outreach**.
   - **Hybrid Retrieval**: Pre-compute startup embeddings (`bge-small-en`) in `pgvector`, filter by structured SQL predicates (city, stage, alumni), and reserve LLM calls strictly for final 120-word email polish.
