export interface SamplePersona {
  id: string;
  label: string;
  subtitle: string;
  fullName: string;
  email: string;
  targetRole: string;
  preferredCities: string[];
  preferredSectors: string[];
  resumeFileName: string;
  rawResumeText: string;
  outsideActivitiesText: string;
}

export const SAMPLE_PERSONAS: SamplePersona[] = [
  {
    id: "iit-ai-builder",
    label: "Aarav Mehta (IIT Delhi · AI & Full-Stack)",
    subtitle: "TypeScript, Python, Voice AI, Open Source · Bengaluru",
    fullName: "Aarav Mehta",
    email: "aarav.mehta@example.edu",
    targetRole: "Founding Full-Stack Engineer",
    preferredCities: ["Bengaluru", "Delhi NCR"],
    preferredSectors: ["AI & Agents", "DevTools & Open Source"],
    resumeFileName: "Aarav_Mehta_Resume.pdf",
    rawResumeText: `Aarav Mehta
B.Tech in Computer Science & Engineering, IIT Delhi (2022 - 2026)
New Delhi / Bengaluru

Experience:
Software Engineering Intern, BrowserStack (Summer 2025)
- Built real-time browser telemetry dashboards in TypeScript, React, Next.js, and Node.js.
- Reduced WebRTC session replay latency by 28% across distributed worker nodes.

Backend Intern, Tata 1mg (Winter 2024)
- Engineered Python FastAPI microservices and Redis caching for prescription search.

Skills:
TypeScript, React, Next.js, Node.js, Python, LLMs, AI Agents, Voice AI, WebRTC, PostgreSQL, Docker, Tailwind CSS`,
    outsideActivitiesText:
      "Built an open-source Hindi/English voice agent for campus hackathon automation using WebRTC and LLMs. Active contributor to Open Source developer tools and Indie Hackers India.",
  },
  {
    id: "bits-fintech-builder",
    label: "Diya Kulkarni (BITS Pilani · Fintech & Product)",
    subtitle: "React, Go, Payments APIs, WealthTech · Bengaluru / Mumbai",
    fullName: "Diya Kulkarni",
    email: "diya.kulkarni@example.edu",
    targetRole: "Product & Full-Stack Intern",
    preferredCities: ["Bengaluru", "Mumbai"],
    preferredSectors: ["Fintech & Payments", "B2B SaaS"],
    resumeFileName: "Diya_Kulkarni_CV.pdf",
    rawResumeText: `Diya Kulkarni
B.E. Electronics & Instrumentation, Minor in Finance, BITS Pilani (2022 - 2026)

Experience:
Product & Engineering Intern, Razorpay (Summer 2025)
- Shipped UPI AutoPay mandate analytics UI in React and TypeScript used by 1,200+ merchants.
- Collaborated with Go backend teams on webhook retry observability.

Projects:
- Built FinPulse, an open-source mutual fund & smallcase portfolio analyzer with Next.js and PostgreSQL.

Skills:
TypeScript, React, Next.js, Go, Node.js, Payments APIs, GraphQL, PostgreSQL, Design Systems`,
    outsideActivitiesText:
      "Lead developer at BITS Pilani Fintech Club; love Product Design, WealthTech, and building clean consumer fintech interfaces.",
  },
  {
    id: "iiit-devtools-builder",
    label: "Rohan Nair (IIIT Hyderabad · Systems & OSS)",
    subtitle: "Go, ClickHouse, Next.js, Open Source · Hyderabad / Bengaluru",
    fullName: "Rohan Nair",
    email: "rohan.nair@example.edu",
    targetRole: "Founding Systems & Full-Stack Intern",
    preferredCities: ["Hyderabad", "Bengaluru"],
    preferredSectors: ["DevTools & Open Source", "AI & Agents"],
    resumeFileName: "Rohan_Nair_Resume.pdf",
    rawResumeText: `Rohan Nair
B.Tech Computer Science, IIIT Hyderabad (2022 - 2026)

Experience:
Open Source Contributor, SigNoz & Plane
- Submitted 9 merged PRs across OpenTelemetry collectors (Go) and Next.js issue triage views.
- Built a local ClickHouse query profiler and Slack alert router.

Engineering Intern, Cashfree Payments (Winter 2024)
- Worked on high-throughput payout reconciliation jobs in Go and Kafka.

Skills:
Go, TypeScript, Next.js, React, ClickHouse, OpenTelemetry, Kafka, Kubernetes, Python, PostgreSQL`,
    outsideActivitiesText:
      "Maintainer of campus Linux & Open Source Users Group. Passionate about Observability, Developer Tools, and high-craft UI engineering.",
  },
];
