import { FounderStartupRecord } from "@/lib/types";

/**
 * Curated, publicly sourced database of 30 real Indian startups & founders
 * spanning Seed (YC / Peak XV Surge), Series A/B, and breakout product teams.
 * No real personal emails are stored; emailPattern shows standard B2B format for methodology demo.
 */
export const INDIAN_STARTUPS: FounderStartupRecord[] = [
  {
    id: "bolna-prateek",
    founderName: "Prateek Sachan",
    firstName: "Prateek",
    lastName: "Sachan",
    role: "Co-Founder",
    startup: "Bolna AI",
    domain: "bolna.ai",
    website: "https://bolna.ai",
    city: "Bengaluru",
    sector: "AI & Agents",
    stage: "Seed",
    foundedYear: 2024,
    teamSize: "10-25",
    education: ["IIT Delhi"],
    degree: "B.Tech, IIT Delhi",
    pastCompanies: ["Atlassian", "BrowserStack", "Zomato", "Tata 1mg"],
    experience: [
      { role: "Co-Founder", company: "Bolna AI", period: "2024 - Present" },
      { role: "Engineering", company: "Atlassian", period: "Prior" },
      { role: "Engineering", company: "BrowserStack", period: "Prior" },
      { role: "Engineering", company: "Zomato & Tata 1mg", period: "Prior" }
    ],
    techStackAndSkills: ["Python", "Voice AI", "LLMs", "WebRTC", "TypeScript", "API Infrastructure"],
    interestsAndCommunities: ["Voice Agents", "Indic AI", "Developer Tools", "Early-Stage Startups"],
    whatTheyBuild:
      "Voice AI orchestration platform enabling teams to build and deploy multilingual conversational voice agents at scale.",
    whyWorkHere:
      "Small, engineering-dense founding team solving low-latency voice streaming and Indic multilingual agents.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Founder public profile (prateeksachan.com) & Indian Startup Times"
  },
  {
    id: "composio-soham",
    founderName: "Soham Ganatra",
    firstName: "Soham",
    lastName: "Ganatra",
    role: "Co-Founder & CEO",
    startup: "Composio",
    domain: "composio.dev",
    website: "https://composio.dev",
    city: "Bengaluru",
    sector: "AI & Agents",
    stage: "Seed",
    foundedYear: 2024,
    teamSize: "20-45",
    education: ["IIT Bombay"],
    degree: "B.Tech in Computer Science, IIT Bombay",
    pastCompanies: ["Startup Founder", "Software Engineering"],
    experience: [
      { role: "Co-Founder & CEO", company: "Composio", period: "2024 - Present" }
    ],
    techStackAndSkills: ["Python", "TypeScript", "AI Agents", "OAuth", "SDKs", "MCP", "Tool Calling"],
    interestsAndCommunities: ["Open Source", "Agentic Workflows", "Developer Ecosystems"],
    whatTheyBuild:
      "Integration and tool-calling platform giving AI agents 250+ authenticated integrations with enterprise apps.",
    whyWorkHere:
      "One of India's fastest-growing open-source AI agent infrastructure teams used by global agent builders.",
    emailPattern: "{first}@{domain}",
    sourceNote: "IIT Bombay alumni records & Inc42 coverage"
  },
  {
    id: "rowboat-arjun",
    founderName: "Arjun Maheswaran",
    firstName: "Arjun",
    lastName: "Maheswaran",
    role: "Co-Founder & CEO",
    startup: "Rowboat Labs",
    domain: "rowboatlabs.com",
    website: "https://rowboatlabs.com",
    city: "Bengaluru",
    sector: "AI & Agents",
    stage: "Seed (YC)",
    foundedYear: 2024,
    teamSize: "5-15",
    education: ["Georgia Institute of Technology", "Anna University"],
    degree: "MS CS, Georgia Tech; BE, SSN (Anna University)",
    pastCompanies: ["Coinbase", "Agara AI", "Twitter", "Google"],
    experience: [
      { role: "Co-Founder & CEO", company: "Rowboat Labs (YC S24)", period: "2024 - Present" },
      { role: "Engineering Leader", company: "Coinbase", period: "Prior" },
      { role: "Co-Founder", company: "Agara AI (Acquired by Coinbase)", period: "Prior" },
      { role: "Software Engineer", company: "Google & Twitter", period: "Prior" }
    ],
    techStackAndSkills: ["TypeScript", "Python", "Knowledge Graphs", "LLMs", "React", "Local-First AI"],
    interestsAndCommunities: ["Y Combinator", "Open Source", "AI Productivity", "Multi-Agent Systems"],
    whatTheyBuild:
      "Open-source AI coworker that builds a local knowledge graph from your work tools to draft emails and prep meetings.",
    whyWorkHere:
      "Second-time YC/acquired founders building high-craft open-source AI agents right out of Bengaluru.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Y Combinator S24 company directory"
  },
  {
    id: "onfinance-anuj",
    founderName: "Anuj Srivastava",
    firstName: "Anuj",
    lastName: "Srivastava",
    role: "Co-Founder & CEO",
    startup: "OnFinance AI",
    domain: "onfinance.ai",
    website: "https://onfinance.ai",
    city: "Bengaluru",
    sector: "AI & Agents",
    stage: "Seed (Surge)",
    foundedYear: 2023,
    teamSize: "20-50",
    education: ["BITS Pilani"],
    degree: "B.E. with Minor in Finance & Economics, BITS Pilani (Goa)",
    pastCompanies: ["Barclays", "Fintech Research"],
    experience: [
      { role: "Co-Founder & CEO", company: "OnFinance AI", period: "2023 - Present" },
      { role: "Quant / Tech", company: "Barclays", period: "Prior" }
    ],
    techStackAndSkills: ["Python", "LLMs", "RAG", "Compliance AI", "TypeScript", "Financial APIs"],
    interestsAndCommunities: ["Peak XV Surge", "BFSI AI", "Fintech", "Quant Finance"],
    whatTheyBuild:
      "Compliance-grade generative AI platform and domain-tuned models (NeoGPT) for banks, wealth managers, and insurers.",
    whyWorkHere:
      "Peak XV-backed applied AI team shipping production LLM agents into regulated financial institutions.",
    emailPattern: "{first}@{domain}",
    sourceNote: "BITS Pilani alumni spotlight & Peak XV Surge coverage"
  },
  {
    id: "sarvam-vivek",
    founderName: "Dr. Vivek Raghavan",
    firstName: "Vivek",
    lastName: "Raghavan",
    role: "Co-Founder",
    startup: "Sarvam AI",
    domain: "sarvam.ai",
    website: "https://sarvam.ai",
    city: "Bengaluru",
    sector: "AI & Agents",
    stage: "Series A",
    foundedYear: 2023,
    teamSize: "50-120",
    education: ["IIT Delhi", "Carnegie Mellon University"],
    degree: "B.Tech EE, IIT Delhi; MS & PhD, Carnegie Mellon University",
    pastCompanies: ["AI4Bharat", "EkStep", "UIDAI / Aadhaar"],
    experience: [
      { role: "Co-Founder", company: "Sarvam AI", period: "2023 - Present" },
      { role: "Chief AI Mentor", company: "AI4Bharat & EkStep", period: "Prior" },
      { role: "Biometrics & Architecture", company: "UIDAI (Aadhaar)", period: "Prior" }
    ],
    techStackAndSkills: ["PyTorch", "Foundation Models", "Voice AI", "Indic NLP", "Distributed Training", "Python"],
    interestsAndCommunities: ["Sovereign AI", "Indic Languages", "Digital Public Infrastructure", "Open Source AI"],
    whatTheyBuild:
      "Full-stack generative AI platform building sovereign Indian foundation models, voice agents, and enterprise AI.",
    whyWorkHere:
      "Frontline sovereign AI engineering in India with deep research talent from IITs and AI4Bharat.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Sarvam.ai & IIT Delhi Distinguished Alumni records"
  },
  {
    id: "signoz-pranay",
    founderName: "Pranay Prateek",
    firstName: "Pranay",
    lastName: "Prateek",
    role: "Co-Founder & CEO",
    startup: "SigNoz",
    domain: "signoz.io",
    website: "https://signoz.io",
    city: "Bengaluru",
    sector: "DevTools & Open Source",
    stage: "Series A",
    foundedYear: 2021,
    teamSize: "35-70",
    education: ["IIT Madras"],
    degree: "B.Tech / Dual Degree, IIT Madras",
    pastCompanies: ["Microsoft", "Product & Growth Leadership"],
    experience: [
      { role: "Co-Founder & CEO", company: "SigNoz (YC W21)", period: "2021 - Present" },
      { role: "Product / Engineering", company: "Enterprise SaaS & Microsoft", period: "Prior" }
    ],
    techStackAndSkills: ["Go", "ClickHouse", "OpenTelemetry", "TypeScript", "React", "Kubernetes"],
    interestsAndCommunities: ["Y Combinator", "Open Source", "Observability", "Developer Tools"],
    whatTheyBuild:
      "Open-source APM and observability platform built natively on OpenTelemetry and ClickHouse (Datadog alternative).",
    whyWorkHere:
      "Deep systems engineering (ClickHouse, Go, OpenTelemetry) with massive global open-source adoption.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Y Combinator company profile & signoz.io"
  },
  {
    id: "appsmith-abhishek",
    founderName: "Abhishek Nayak",
    firstName: "Abhishek",
    lastName: "Nayak",
    role: "Co-Founder & CEO",
    startup: "Appsmith",
    domain: "appsmith.com",
    website: "https://appsmith.com",
    city: "Bengaluru",
    sector: "DevTools & Open Source",
    stage: "Series B",
    foundedYear: 2019,
    teamSize: "80-150",
    education: ["BITS Pilani"],
    degree: "B.E., BITS Pilani",
    pastCompanies: ["Belong", "Tech Entrepreneurship"],
    experience: [
      { role: "Co-Founder & CEO", company: "Appsmith", period: "2019 - Present" },
      { role: "Co-Founder", company: "Prior B2B Startups", period: "Prior" }
    ],
    techStackAndSkills: ["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    interestsAndCommunities: ["Open Source", "Low-Code DevTools", "Developer Experience", "Remote Engineering"],
    whatTheyBuild:
      "Open-source low-code developer platform to rapidly build internal tools, admin panels, and AI workflows.",
    whyWorkHere:
      "Iconic remote-friendly Indian DevTools startup with 35k+ GitHub stars and strong full-stack engineering culture.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Appsmith public team & BITS Pilani alumni profiles"
  },
  {
    id: "plane-vamsi",
    founderName: "Vamsi Kurama",
    firstName: "Vamsi",
    lastName: "Kurama",
    role: "Co-Founder & CEO",
    startup: "Plane",
    domain: "plane.so",
    website: "https://plane.so",
    city: "Hyderabad",
    sector: "DevTools & Open Source",
    stage: "Series A",
    foundedYear: 2022,
    teamSize: "40-80",
    education: ["JNTU Kakinada"],
    degree: "B.Tech in Computer Science, JNTU Kakinada",
    pastCompanies: ["Caravel AI", "Engineering & Consulting"],
    experience: [
      { role: "Co-Founder & CEO", company: "Plane (plane.so)", period: "2022 - Present" }
    ],
    techStackAndSkills: ["Next.js", "TypeScript", "Python", "Django", "PostgreSQL", "Tailwind CSS"],
    interestsAndCommunities: ["Open Source", "Product Craft", "Project Management", "Design Engineering"],
    whatTheyBuild:
      "Open-source, AI-native software development and project management platform replacing Jira and Linear.",
    whyWorkHere:
      "High-craft UI/UX engineering in TypeScript/Next.js + Django, competing globally from Hyderabad & Bengaluru.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Plane.so public profiles & Apple Podcasts / founder interviews"
  },
  {
    id: "suprsend-nikita",
    founderName: "Nikita Navral",
    firstName: "Nikita",
    lastName: "Navral",
    role: "Co-Founder",
    startup: "SuprSend",
    domain: "suprsend.com",
    website: "https://suprsend.com",
    city: "Bengaluru",
    sector: "DevTools & Open Source",
    stage: "Seed",
    foundedYear: 2021,
    teamSize: "15-35",
    education: ["IIT Delhi"],
    degree: "B.Tech, IIT Delhi",
    pastCompanies: ["Housing.com", "B2B Product Leadership"],
    experience: [
      { role: "Co-Founder", company: "SuprSend", period: "2021 - Present" }
    ],
    techStackAndSkills: ["Node.js", "Python", "Kafka", "Redis", "React", "Notification APIs"],
    interestsAndCommunities: ["Developer Infrastructure", "Product Engineering", "SaaS", "API Design"],
    whatTheyBuild:
      "Multi-channel notification infrastructure and workflow orchestration for engineering and product teams.",
    whyWorkHere:
      "Lean developer-infra team tackling high-throughput messaging reliability and clean developer SDKs.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Economic Times & SuprSend press releases"
  },
  {
    id: "postman-abhinav",
    founderName: "Abhinav Asthana",
    firstName: "Abhinav",
    lastName: "Asthana",
    role: "Co-Founder & CEO",
    startup: "Postman",
    domain: "postman.com",
    website: "https://postman.com",
    city: "Bengaluru",
    sector: "DevTools & Open Source",
    stage: "Growth",
    foundedYear: 2014,
    teamSize: "500+",
    education: ["BITS Pilani"],
    degree: "B.E. (Hons) Electronics & Programming, BITS Pilani",
    pastCompanies: ["Yahoo", "TeliportMe"],
    experience: [
      { role: "Co-Founder & CEO", company: "Postman", period: "2014 - Present" },
      { role: "Intern / Software", company: "Yahoo", period: "Prior" }
    ],
    techStackAndSkills: ["JavaScript", "Node.js", "TypeScript", "API Testing", "Electron", "Distributed Systems"],
    interestsAndCommunities: ["API Ecosystems", "Developer Tools", "Product Design"],
    whatTheyBuild:
      "Global API platform used by 30M+ developers to design, build, test, and collaborate on APIs.",
    whyWorkHere:
      "Gold standard for Indian developer-first product engineering with strong roots in Bengaluru.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Postman public leadership & BITS Pilani alumni records"
  },
  {
    id: "dodo-rishabh",
    founderName: "Rishabh Goel",
    firstName: "Rishabh",
    lastName: "Goel",
    role: "Co-Founder & CEO",
    startup: "Dodo Payments",
    domain: "dodopayments.com",
    website: "https://dodopayments.com",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Seed",
    foundedYear: 2024,
    teamSize: "15-35",
    education: ["London Business School"],
    degree: "MBA, London Business School",
    pastCompanies: ["Cross-border Fintech", "B2B Payments"],
    experience: [
      { role: "Co-Founder & CEO", company: "Dodo Payments", period: "2024 - Present" }
    ],
    techStackAndSkills: ["TypeScript", "Next.js", "Payments APIs", "Webhooks", "Billing", "Rust / Go"],
    interestsAndCommunities: ["Indie Hackers", "Global SaaS from India", "Cross-Border Fintech", "AI Monetization"],
    whatTheyBuild:
      "Merchant of Record (MoR) and global billing infrastructure helping Indian SaaS and AI builders accept global payments.",
    whyWorkHere:
      "Directly solves the hardest distribution pain for Indian indie/AI builders selling globally.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Inc42 & Dodo Payments public site"
  },
  {
    id: "powerup-prateek",
    founderName: "Prateek Jindal",
    firstName: "Prateek",
    lastName: "Jindal",
    role: "Founder & CEO",
    startup: "PowerUp Money",
    domain: "powerup.money",
    website: "https://powerup.money",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Seed",
    foundedYear: 2024,
    teamSize: "15-30",
    education: ["IIM Mumbai", "Bharati Vidyapeeth Delhi"],
    degree: "B.Tech CS, Bharati Vidyapeeth; MBA, IIM Mumbai",
    pastCompanies: ["Uni Cards", "Ola", "PayU"],
    experience: [
      { role: "Founder & CEO", company: "PowerUp Money", period: "2024 - Present" },
      { role: "Co-Founder & CPO", company: "Uni Cards", period: "Prior" }
    ],
    techStackAndSkills: ["React Native", "TypeScript", "Node.js", "WealthTech APIs", "Consumer Product"],
    interestsAndCommunities: ["Personal Finance", "Consumer Fintech", "Product Design"],
    whatTheyBuild:
      "Consumer wealth management and financial health platform backed by Accel, Peak XV, and Flourish.",
    whyWorkHere:
      "Second-time fintech founder (ex-Uni Cards) building high-trust consumer financial UX.",
    emailPattern: "{first}@{domain}",
    sourceNote: "YNOS & Accel / Peak XV funding announcements"
  },
  {
    id: "razorpay-harshil",
    founderName: "Harshil Mathur",
    firstName: "Harshil",
    lastName: "Mathur",
    role: "Co-Founder & CEO",
    startup: "Razorpay",
    domain: "razorpay.com",
    website: "https://razorpay.com",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Growth",
    foundedYear: 2014,
    teamSize: "500+",
    education: ["IIT Roorkee"],
    degree: "B.Tech in Computer Science, IIT Roorkee",
    pastCompanies: ["Schlumberger"],
    experience: [
      { role: "Co-Founder & CEO", company: "Razorpay (YC W15)", period: "2014 - Present" },
      { role: "Wireline Field Engineer", company: "Schlumberger", period: "Prior" }
    ],
    techStackAndSkills: ["Go", "PHP", "Java", "React", "UPI / Payments", "Distributed Systems"],
    interestsAndCommunities: ["Y Combinator", "Fintech Infrastructure", "India Stack", "Developer Experience"],
    whatTheyBuild:
      "Full-stack payments, banking, and business fintech platform powering online commerce across India.",
    whyWorkHere:
      "Landmark fintech engineering culture with deep payments reliability and developer-first APIs.",
    emailPattern: "{first}@{domain}",
    sourceNote: "IIT Roorkee & YC W15 public records"
  },
  {
    id: "smallcase-vasanth",
    founderName: "Vasanth Kamath",
    firstName: "Vasanth",
    lastName: "Kamath",
    role: "Co-Founder & CEO",
    startup: "Smallcase",
    domain: "smallcase.com",
    website: "https://smallcase.com",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Series B",
    foundedYear: 2015,
    teamSize: "200+",
    education: ["IIT Kharagpur"],
    degree: "B.Tech / M.Tech, IIT Kharagpur",
    pastCompanies: ["Financial Analytics"],
    experience: [
      { role: "Co-Founder & CEO", company: "Smallcase", period: "2015 - Present" }
    ],
    techStackAndSkills: ["React", "TypeScript", "Node.js", "Python", "Capital Markets APIs"],
    interestsAndCommunities: ["WealthTech", "Product Design", "Retail Investing", "Fintech"],
    whatTheyBuild:
      "Modern wealth and model-portfolio investment platform connecting retail investors, advisors, and brokers.",
    whyWorkHere:
      "Known for thoughtful consumer fintech design and high-ownership full-stack product squads.",
    emailPattern: "{first}@{domain}",
    sourceNote: "IIT Kharagpur alumni & Smallcase public profiles"
  },
  {
    id: "decentro-rohit",
    founderName: "Rohit Taneja",
    firstName: "Rohit",
    lastName: "Taneja",
    role: "Co-Founder & CEO",
    startup: "Decentro",
    domain: "decentro.tech",
    website: "https://decentro.tech",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Series A",
    foundedYear: 2020,
    teamSize: "80-150",
    education: ["IIT Delhi"],
    degree: "B.Tech CS, IIT Delhi",
    pastCompanies: ["Sony", "Mypoolin"],
    experience: [
      { role: "Co-Founder & CEO", company: "Decentro (YC S20)", period: "2020 - Present" },
      { role: "Co-Founder", company: "Mypoolin", period: "Prior" },
      { role: "Engineer", company: "Sony Japan", period: "Prior" }
    ],
    techStackAndSkills: ["Python", "AWS", "Banking APIs", "KYC / Compliance", "Microservices"],
    interestsAndCommunities: ["Y Combinator", "API Banking", "Fintech", "India Stack"],
    whatTheyBuild:
      "API banking, KYC, and embedded financial infrastructure platform enabling companies to launch financial products fast.",
    whyWorkHere:
      "YC-backed API-first fintech team where engineers work directly on banking rails and compliance automation.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Decentro.tech & YC S20 directory"
  },
  {
    id: "cashfree-akash",
    founderName: "Akash Sinha",
    firstName: "Akash",
    lastName: "Sinha",
    role: "Co-Founder & CEO",
    startup: "Cashfree Payments",
    domain: "cashfree.com",
    website: "https://cashfree.com",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Growth",
    foundedYear: 2015,
    teamSize: "400+",
    education: ["IIIT Hyderabad"],
    degree: "B.Tech CSE, IIIT Hyderabad",
    pastCompanies: ["Amazon", "BankBazaar"],
    experience: [
      { role: "Co-Founder & CEO", company: "Cashfree Payments (YC S17)", period: "2015 - Present" },
      { role: "Software Engineer", company: "Amazon", period: "Prior" }
    ],
    techStackAndSkills: ["Java", "Go", "React", "Payment Gateways", "Distributed Systems"],
    interestsAndCommunities: ["Y Combinator", "Payments Infrastructure", "High-Scale Systems"],
    whatTheyBuild:
      "Payments and API banking platform powering payouts, payment links, and instant settlements for Indian businesses.",
    whyWorkHere:
      "Strong CS engineering DNA (IIIT-H / IIT-Kgp founders) solving scale and payment reliability.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Cashfree & IIIT Hyderabad alumni spotlights"
  },
  {
    id: "jar-misbah",
    founderName: "Misbah Ashraf",
    firstName: "Misbah",
    lastName: "Ashraf",
    role: "Co-Founder & CEO",
    startup: "Jar",
    domain: "myjar.app",
    website: "https://myjar.app",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Series B",
    foundedYear: 2021,
    teamSize: "150+",
    education: ["Amity University"],
    degree: "Computer Science (Dropout), Amity University",
    pastCompanies: ["Marsplay", "Cibola"],
    experience: [
      { role: "Co-Founder & CEO", company: "Jar", period: "2021 - Present" },
      { role: "Founder", company: "Marsplay", period: "Prior" }
    ],
    techStackAndSkills: ["Android", "Kotlin", "Node.js", "UPI AutoPay", "Consumer Growth"],
    interestsAndCommunities: ["Bharat Consumer Tech", "Micro-Savings", "Consumer Gamification"],
    whatTheyBuild:
      "Daily micro-savings and digital gold app built for young Indians via seamless UPI AutoPay.",
    whyWorkHere:
      "Masterclass in consumer product loops and building fintech habits for Bharat.",
    emailPattern: "{first}@{domain}",
    sourceNote: "StartupTalky & Jar public press"
  },
  {
    id: "jupiter-jitendra",
    founderName: "Jitendra Gupta",
    firstName: "Jitendra",
    lastName: "Gupta",
    role: "Founder & CEO",
    startup: "Jupiter",
    domain: "jupiter.money",
    website: "https://jupiter.money",
    city: "Mumbai",
    sector: "Fintech & Payments",
    stage: "Series B",
    foundedYear: 2019,
    teamSize: "300+",
    education: ["Sydenham College Mumbai", "ICAI"],
    degree: "B.Com, Sydenham College; Chartered Accountant (ICAI)",
    pastCompanies: ["Citrus Pay", "PayU", "ICICI Bank"],
    experience: [
      { role: "Founder & CEO", company: "Jupiter", period: "2019 - Present" },
      { role: "MD / Founder", company: "PayU India / Citrus Pay", period: "Prior" }
    ],
    techStackAndSkills: ["React Native", "Kotlin", "Go", "Consumer Banking", "Design Systems"],
    interestsAndCommunities: ["Mumbai Fintech", "Consumer UX", "Neobanking"],
    whatTheyBuild:
      "Digital consumer banking and personal finance app built with a clean, design-forward user experience.",
    whyWorkHere:
      "Mumbai's flagship consumer fintech team led by repeat fintech operator Jitendra Gupta.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Plaksha / Jupiter public leadership bio"
  },
  {
    id: "cred-kunal",
    founderName: "Kunal Shah",
    firstName: "Kunal",
    lastName: "Shah",
    role: "Founder",
    startup: "CRED",
    domain: "cred.club",
    website: "https://cred.club",
    city: "Bengaluru",
    sector: "Fintech & Payments",
    stage: "Growth",
    foundedYear: 2018,
    teamSize: "500+",
    education: ["Wilson College Mumbai"],
    degree: "B.A. Philosophy, Wilson College Mumbai",
    pastCompanies: ["Freecharge", "PaisaBack"],
    experience: [
      { role: "Founder", company: "CRED", period: "2018 - Present" },
      { role: "Co-Founder & CEO", company: "Freecharge", period: "Prior" }
    ],
    techStackAndSkills: ["Design Engineering", "React Native", "Go", "Java", "Consumer Product"],
    interestsAndCommunities: ["Design Craft", "Consumer Psychology", "Fintech", "High-Trust Communities"],
    whatTheyBuild:
      "High-trust credit, payments, and financial club for creditworthy individuals in India.",
    whyWorkHere:
      "Renowned across India for extreme UI/UX polish, design engineering, and product thinking.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Wikipedia & public CRED engineering blogs"
  },
  {
    id: "ultrahuman-mohit",
    founderName: "Mohit Kumar",
    firstName: "Mohit",
    lastName: "Kumar",
    role: "Co-Founder & CEO",
    startup: "Ultrahuman",
    domain: "ultrahuman.com",
    website: "https://ultrahuman.com",
    city: "Bengaluru",
    sector: "Consumer & Health",
    stage: "Series B",
    foundedYear: 2019,
    teamSize: "200+",
    education: ["PES University"],
    degree: "B.E., PES University Bengaluru",
    pastCompanies: ["Zomato", "Runnr", "Ola"],
    experience: [
      { role: "Co-Founder & CEO", company: "Ultrahuman", period: "2019 - Present" },
      { role: "COO Food Delivery", company: "Zomato", period: "Prior" },
      { role: "Co-Founder & CEO", company: "Roadrunnr / Runnr", period: "Prior" }
    ],
    techStackAndSkills: ["iOS / Swift", "Android", "BLE / Hardware", "Python", "Health Analytics"],
    interestsAndCommunities: ["HealthTech", "Wearables", "Consumer Hardware", "Fitness & Longevity"],
    whatTheyBuild:
      "Global metabolic health and smart wearable platform (Ultrahuman Ring AIR) engineered out of India.",
    whyWorkHere:
      "Rare Indian consumer hardware + AI health-insights company shipping globally from Bengaluru.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Livemint & Inc42 founder profiles"
  },
  {
    id: "zepto-aadit",
    founderName: "Aadit Palicha",
    firstName: "Aadit",
    lastName: "Palicha",
    role: "Co-Founder & CEO",
    startup: "Zepto",
    domain: "zeptonow.com",
    website: "https://zeptonow.com",
    city: "Mumbai",
    sector: "Consumer & Health",
    stage: "Growth",
    foundedYear: 2021,
    teamSize: "500+",
    education: ["Stanford University"],
    degree: "Computer Science (Dropout), Stanford University",
    pastCompanies: ["KiranaKart", "GoPool"],
    experience: [
      { role: "Co-Founder & CEO", company: "Zepto (YC Continuity)", period: "2021 - Present" }
    ],
    techStackAndSkills: ["Go", "React Native", "Python", "Logistics Optimization", "Supply Chain"],
    interestsAndCommunities: ["Quick Commerce", "Execution Speed", "Consumer Apps", "Mumbai Startups"],
    whatTheyBuild:
      "10-minute quick-commerce platform operating dark stores and hyperlocal fulfillment across Indian cities.",
    whyWorkHere:
      "Extreme execution velocity and real-time logistics/routing engineering at massive consumer scale.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Public news & founder interviews"
  },
  {
    id: "supertails-varun",
    founderName: "Varun Sadana",
    firstName: "Varun",
    lastName: "Sadana",
    role: "Co-Founder",
    startup: "Supertails",
    domain: "supertails.com",
    website: "https://supertails.com",
    city: "Bengaluru",
    sector: "Consumer & Health",
    stage: "Series B",
    foundedYear: 2021,
    teamSize: "150+",
    education: ["NIT Kurukshetra", "IIM Lucknow"],
    degree: "B.Tech Mechanical, NIT Kurukshetra; MBA, IIM Lucknow",
    pastCompanies: ["Licious"],
    experience: [
      { role: "Co-Founder", company: "Supertails", period: "2021 - Present" },
      { role: "Operations & Leadership", company: "Licious", period: "Prior" }
    ],
    techStackAndSkills: ["Next.js", "React Native", "Node.js", "E-commerce", "Telehealth"],
    interestsAndCommunities: ["Consumer Brands", "Pet Tech", "Full-Stack Consumer Operations"],
    whatTheyBuild:
      "Full-stack pet care platform combining e-commerce, online vet consultations, and pet pharmacy in India.",
    whyWorkHere:
      "Fast-growing consumer brand with strong unit economics and modern full-stack commerce/telehealth.",
    emailPattern: "{first}@{domain}",
    sourceNote: "FounderThesis & StartupTalky"
  },
  {
    id: "kukufm-lalchand",
    founderName: "Lal Chand Bisu",
    firstName: "Lal Chand",
    lastName: "Bisu",
    role: "Co-Founder & CEO",
    startup: "Kuku FM",
    domain: "kukufm.com",
    website: "https://kukufm.com",
    city: "Mumbai",
    sector: "Consumer & Health",
    stage: "Series B",
    foundedYear: 2018,
    teamSize: "200+",
    education: ["IIT Jodhpur"],
    degree: "B.Tech, IIT Jodhpur",
    pastCompanies: ["EasyPrep", "Toppr"],
    experience: [
      { role: "Co-Founder & CEO", company: "Kuku FM", period: "2018 - Present" }
    ],
    techStackAndSkills: ["Android", "Python", "Audio AI", "Recommendation Systems", "React"],
    interestsAndCommunities: ["Consumer Content", "Bharat Internet", "Generative Audio", "Regional Languages"],
    whatTheyBuild:
      "India's leading audio and micro-drama content platform with personalized AI recommendations across Indian languages.",
    whyWorkHere:
      "Deep consumer engagement across Bharat languages with increasing AI audio/content automation.",
    emailPattern: "{first}@{domain}",
    sourceNote: "IIT Jodhpur alumni features & StartupFox"
  },
  {
    id: "pixxel-awais",
    founderName: "Awais Ahmed",
    firstName: "Awais",
    lastName: "Ahmed",
    role: "Co-Founder & CEO",
    startup: "Pixxel",
    domain: "pixxel.space",
    website: "https://pixxel.space",
    city: "Bengaluru",
    sector: "SpaceTech & DeepTech",
    stage: "Series B",
    foundedYear: 2019,
    teamSize: "150+",
    education: ["BITS Pilani"],
    degree: "M.Sc. Mathematics & Manufacturing Engg, BITS Pilani",
    pastCompanies: ["Hyperloop India"],
    experience: [
      { role: "Co-Founder & CEO", company: "Pixxel", period: "2019 - Present" },
      { role: "Founding Member", company: "Hyperloop India", period: "Prior" }
    ],
    techStackAndSkills: ["Python", "Computer Vision", "Geospatial AI", "Embedded C++", "Data Pipelines"],
    interestsAndCommunities: ["SpaceTech", "Climate Tech", "DeepTech", "Earth Observation"],
    whatTheyBuild:
      "Constellation of hyperspectral Earth-imaging satellites and geospatial analytics platform.",
    whyWorkHere:
      "One of India's most ambitious deep-tech teams turning satellite imagery into climate & industry intelligence.",
    emailPattern: "{first}@{domain}",
    sourceNote: "awaisahmed.com & Wikipedia"
  },
  {
    id: "agnikul-srinath",
    founderName: "Srinath Ravichandran",
    firstName: "Srinath",
    lastName: "Ravichandran",
    role: "Co-Founder & CEO",
    startup: "Agnikul Cosmos",
    domain: "agnikul.in",
    website: "https://agnikul.in",
    city: "Chennai",
    sector: "SpaceTech & DeepTech",
    stage: "Series B",
    foundedYear: 2017,
    teamSize: "200+",
    education: ["College of Engineering Guindy", "Columbia University", "UIUC", "IIT Madras"],
    degree: "B.E. Anna Univ (CEG); MS Columbia; MS Aerospace UIUC",
    pastCompanies: ["Aerospace & Quant Finance"],
    experience: [
      { role: "Co-Founder & CEO", company: "Agnikul Cosmos (IIT Madras incubated)", period: "2017 - Present" }
    ],
    techStackAndSkills: ["C++", "Flight Telemetry", "Simulation", "Python", "Embedded Systems"],
    interestsAndCommunities: ["SpaceTech", "IIT Madras Research Park", "Hardware & Software"],
    whatTheyBuild:
      "Private orbital launch vehicle company building 3D-printed rocket engines and dedicated small-satellite launches.",
    whyWorkHere:
      "Historic Indian space-tech pioneer incubated at IIT Madras with real orbital hardware & telemetry software.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Hindustan Times & Agnikul public site"
  },
  {
    id: "sprinto-girish",
    founderName: "Girish Redekar",
    firstName: "Girish",
    lastName: "Redekar",
    role: "Co-Founder & CEO",
    startup: "Sprinto",
    domain: "sprinto.com",
    website: "https://sprinto.com",
    city: "Bengaluru",
    sector: "B2B SaaS",
    stage: "Series B",
    foundedYear: 2020,
    teamSize: "200+",
    education: ["Computer Science Engineering"],
    degree: "B.E. Computer Science",
    pastCompanies: ["RecruiterBox"],
    experience: [
      { role: "Co-Founder & CEO", company: "Sprinto", period: "2020 - Present" },
      { role: "Co-Founder", company: "RecruiterBox (Acquired)", period: "Prior" }
    ],
    techStackAndSkills: ["TypeScript", "Node.js", "React", "AWS", "Security Automation", "GraphQL"],
    interestsAndCommunities: ["B2B SaaS", "Security & Compliance", "Workflow Automation"],
    whatTheyBuild:
      "Automated security compliance platform (SOC 2, ISO 27001, HIPAA) for cloud-native SaaS companies.",
    whyWorkHere:
      "Repeat SaaS founders (RecruiterBox exit) building fast-growing global B2B compliance automation.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Sprinto.com & Medium founder interviews"
  },
  {
    id: "rocketium-satej",
    founderName: "Satej Sirur",
    firstName: "Satej",
    lastName: "Sirur",
    role: "Co-Founder & CEO",
    startup: "Rocketium",
    domain: "rocketium.com",
    website: "https://rocketium.com",
    city: "Bengaluru",
    sector: "B2B SaaS",
    stage: "Series A",
    foundedYear: 2015,
    teamSize: "60-120",
    education: ["NIT Surathkal"],
    degree: "B.Tech, Engineering",
    pastCompanies: ["Amazon", "TaxiForSure"],
    experience: [
      { role: "Co-Founder & CEO", company: "Rocketium", period: "2015 - Present" },
      { role: "Software / Product", company: "Amazon", period: "Prior" }
    ],
    techStackAndSkills: ["React", "Canvas / WebGL", "TypeScript", "Node.js", "Generative AI"],
    interestsAndCommunities: ["Creative Automation", "AI Design Tools", "B2B SaaS"],
    whatTheyBuild:
      "AI-powered creative operations platform automating campaign visuals, banners, and video production at scale.",
    whyWorkHere:
      "Rich browser-canvas engineering + generative AI workflows serving enterprise consumer brands.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Wikipedia & Rocketium public profiles"
  },
  {
    id: "optifye-vivaan",
    founderName: "Vivaan Baid",
    firstName: "Vivaan",
    lastName: "Baid",
    role: "Co-Founder",
    startup: "Optifye.ai",
    domain: "optifye.ai",
    website: "https://optifye.ai",
    city: "Delhi NCR",
    sector: "AI & Agents",
    stage: "Seed (YC)",
    foundedYear: 2024,
    teamSize: "5-15",
    education: ["Purdue University"],
    degree: "Computer Science / Engineering",
    pastCompanies: ["Early-Stage Tech"],
    experience: [
      { role: "Co-Founder", company: "Optifye.ai (YC W25)", period: "2024 - Present" }
    ],
    techStackAndSkills: ["Computer Vision", "Python", "PyTorch", "Edge AI", "React"],
    interestsAndCommunities: ["Y Combinator", "Manufacturing AI", "Delhi NCR Startups"],
    whatTheyBuild:
      "Computer-vision and AI analytics platform deployed in factories to track real-time assembly workflows and SOPs.",
    whyWorkHere:
      "Fresh YC W25 team building real-world edge computer vision in Delhi-NCR.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Y Combinator W25 company directory"
  },
  {
    id: "surebright-manish",
    founderName: "Manish Chauhan",
    firstName: "Manish",
    lastName: "Chauhan",
    role: "Co-Founder & CEO",
    startup: "SureBright",
    domain: "surebright.com",
    website: "https://surebright.com",
    city: "Delhi NCR",
    sector: "B2B SaaS",
    stage: "Seed (YC)",
    foundedYear: 2023,
    teamSize: "10-25",
    education: ["University of Waterloo", "INSEAD"],
    degree: "BCS CS, Waterloo; MBA, INSEAD",
    pastCompanies: ["Fintech & InsurTech Leadership"],
    experience: [
      { role: "Co-Founder & CEO", company: "SureBright (YC S24)", period: "2023 - Present" }
    ],
    techStackAndSkills: ["TypeScript", "React", "LLMs", "Shopify / E-commerce APIs", "Node.js"],
    interestsAndCommunities: ["Y Combinator", "InsurTech", "LLM Automation", "E-commerce SaaS"],
    whatTheyBuild:
      "Embeddable AI-powered product warranty and shipping protection infrastructure for online merchants.",
    whyWorkHere:
      "YC S24 team blending LLM automation with high-margin e-commerce infrastructure.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Y Combinator S24 & Wellfound"
  },
  {
    id: "neysa-sharad",
    founderName: "Sharad Sanghi",
    firstName: "Sharad",
    lastName: "Sanghi",
    role: "Co-Founder & CEO",
    startup: "Neysa",
    domain: "neysa.ai",
    website: "https://neysa.ai",
    city: "Mumbai",
    sector: "AI & Agents",
    stage: "Series A",
    foundedYear: 2023,
    teamSize: "50-100",
    education: ["IIT Bombay", "Columbia University"],
    degree: "B.Tech EE, IIT Bombay; MS, Columbia University",
    pastCompanies: ["Netmagic", "NTT Global Data Centers"],
    experience: [
      { role: "Co-Founder & CEO", company: "Neysa", period: "2023 - Present" },
      { role: "Founder & MD", company: "Netmagic (NTT)", period: "Prior" }
    ],
    techStackAndSkills: ["Kubernetes", "GPU Cloud", "MLOps", "Python", "Go", "Infrastructure"],
    interestsAndCommunities: ["AI Infrastructure", "Cloud Native", "IIT Bombay Alumni", "Mumbai Tech"],
    whatTheyBuild:
      "AI acceleration cloud and managed GPU/MLOps platform helping enterprises train and deploy AI workloads.",
    whyWorkHere:
      "Well-capitalized AI infrastructure builder in Mumbai led by cloud pioneer Sharad Sanghi.",
    emailPattern: "{first}@{domain}",
    sourceNote: "Neysa.ai & Forbes India"
  }
];
