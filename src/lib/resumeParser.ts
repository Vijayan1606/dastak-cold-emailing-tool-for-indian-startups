import { UserBackground } from "@/lib/types";

const KNOWN_COLLEGES = [
  "IIT Bombay",
  "IIT Delhi",
  "IIT Madras",
  "IIT Kharagpur",
  "IIT Roorkee",
  "IIT Kanpur",
  "IIT Guwahati",
  "IIT Hyderabad",
  "IIT Jodhpur",
  "IIT (BHU) Varanasi",
  "IIT BHU",
  "BITS Pilani",
  "IIIT Hyderabad",
  "IIIT Delhi",
  "IIIT Bangalore",
  "NIT Surathkal",
  "NIT Trichy",
  "NIT Warangal",
  "NIT Kurukshetra",
  "NIT Nagpur",
  "PES University",
  "VIT Vellore",
  "DTU",
  "NSUT",
  "IIM Ahmedabad",
  "IIM Bangalore",
  "IIM Calcutta",
  "IIM Lucknow",
  "IIM Mumbai",
  "ISB",
  "SRM",
  "Manipal",
  "Amity University",
  "JNTU Kakinada",
  "Anna University",
  "Stanford University",
  "University of Waterloo",
  "Georgia Institute of Technology",
  "Carnegie Mellon University",
  "Columbia University",
];

const KNOWN_COMPANIES = [
  "Flipkart",
  "Razorpay",
  "Atlassian",
  "BrowserStack",
  "Zomato",
  "Swiggy",
  "Google",
  "Microsoft",
  "Amazon",
  "Coinbase",
  "Twitter",
  "Postman",
  "CRED",
  "Groww",
  "Zerodha",
  "Zepto",
  "Ola",
  "PayU",
  "Uni Cards",
  "Licious",
  "Toppr",
  "Tata 1mg",
  "Sony",
  "Barclays",
  "McKinsey",
  "Housing.com",
  "Schlumberger",
  "Proofr",
  "Appsmith",
  "Hasura",
  "SigNoz",
  "Meesho",
  "PhonePe",
  "Freshworks",
];

const KNOWN_SKILLS = [
  "TypeScript",
  "JavaScript",
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "Python",
  "Go",
  "Rust",
  "Java",
  "C++",
  "Kotlin",
  "Swift",
  "PyTorch",
  "LLMs",
  "AI Agents",
  "RAG",
  "Voice AI",
  "WebRTC",
  "Computer Vision",
  "Knowledge Graphs",
  "PostgreSQL",
  "ClickHouse",
  "Redis",
  "Kafka",
  "Docker",
  "Kubernetes",
  "AWS",
  "Tailwind CSS",
  "GraphQL",
  "Django",
  "FastAPI",
  "OpenTelemetry",
  "MCP",
  "OAuth",
  "Payments APIs",
  "API Infrastructure",
  "Distributed Systems",
  "Design Systems",
];

const KNOWN_INTERESTS = [
  "Open Source",
  "Y Combinator",
  "Voice Agents",
  "Indic AI",
  "Developer Tools",
  "Agentic Workflows",
  "Fintech",
  "WealthTech",
  "Indie Hackers",
  "Product Design",
  "Design Engineering",
  "SpaceTech",
  "HealthTech",
  "Wearables",
  "Observability",
  "B2B SaaS",
  "Security",
  "Quick Commerce",
  "Early-Stage Startups",
  "AI Productivity",
  "Hackathons",
];

const CITY_ALIASES: Record<string, string> = {
  bengaluru: "Bengaluru",
  bangalore: "Bengaluru",
  mumbai: "Mumbai",
  "delhi ncr": "Delhi NCR",
  delhi: "Delhi NCR",
  "new delhi": "Delhi NCR",
  gurugram: "Delhi NCR",
  gurgaon: "Delhi NCR",
  noida: "Delhi NCR",
  hyderabad: "Hyderabad",
  chennai: "Chennai",
  pune: "Pune",
};

function matchKeywords(corpus: string, dictionary: string[]): string[] {
  const lower = corpus.toLowerCase();
  const found = new Set<string>();

  for (const item of dictionary) {
    const escaped = item.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const boundaryPattern = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
    if (boundaryPattern.test(lower)) {
      found.add(item);
    }
  }
  return Array.from(found);
}

function extractRegexColleges(corpus: string): string[] {
  const matches = new Set<string>();
  const pattern =
    /\b((?:IIT|NIT|IIIT|IIM|BITS)\s+[A-Z][a-zA-Z()]+|[A-Z][a-zA-Z]+\s+(?:Institute of Technology|University|College of Engineering))\b/g;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(corpus)) !== null) {
    const cleaned = m[1].trim();
    if (cleaned.length > 3 && cleaned.length < 50) {
      matches.add(cleaned);
    }
  }
  return Array.from(matches);
}

function extractCities(corpus: string): string[] {
  const lower = corpus.toLowerCase();
  const cities = new Set<string>();
  for (const [alias, canonical] of Object.entries(CITY_ALIASES)) {
    const re = new RegExp(`\\b${alias}\\b`, "i");
    if (re.test(lower)) {
      cities.add(canonical);
    }
  }
  return Array.from(cities);
}

function extractHighlights(resumeText: string, outsideText: string): string[] {
  const combined = `${resumeText}\n${outsideText}`;
  const lines = combined
    .split(/\r?\n|(?<=[.!?])\s+/)
    .map((line) => line.replace(/^[\s•\-*]+/, "").trim())
    .filter((line) => line.length >= 24 && line.length <= 180);

  const actionVerb =
    /\b(built|shipped|created|led|launched|scaled|engineered|won|designed|open-sourced|developed|automated|published)\b/i;

  const prioritized = lines.filter((line) => actionVerb.test(line));
  const pool = prioritized.length > 0 ? prioritized : lines;
  return Array.from(new Set(pool)).slice(0, 4);
}

export function extractUserFacts(input: {
  fullName?: string;
  email?: string;
  resumeFileName?: string;
  rawResumeText: string;
  outsideActivitiesText: string;
  targetRole?: string;
  preferredCities?: string[];
  preferredSectors?: string[];
}): UserBackground {
  const corpus = `${input.rawResumeText}\n${input.outsideActivitiesText}`;

  const education = Array.from(
    new Set([
      ...matchKeywords(corpus, KNOWN_COLLEGES),
      ...extractRegexColleges(corpus),
    ])
  );

  // Infer name from first non-empty line if missing
  let fullName = (input.fullName || "").trim();
  if (!fullName && input.rawResumeText.trim()) {
    const firstLine = input.rawResumeText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.length > 2 && l.length < 48 && !l.includes("@"));
    if (firstLine) fullName = firstLine;
  }
  if (!fullName) fullName = "Ananya Verma";

  // Infer email from text if missing
  let email = (input.email || "").trim();
  if (!email) {
    const emailMatch = corpus.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) email = emailMatch[0];
  }

  const pastCompanies = matchKeywords(corpus, KNOWN_COMPANIES);
  const skills = matchKeywords(corpus, KNOWN_SKILLS);
  const interests = matchKeywords(corpus, KNOWN_INTERESTS);
  const cities = extractCities(corpus);
  const highlights = extractHighlights(
    input.rawResumeText,
    input.outsideActivitiesText
  );

  return {
    fullName,
    email,
    resumeFileName: input.resumeFileName,
    rawResumeText: input.rawResumeText,
    outsideActivitiesText: input.outsideActivitiesText,
    targetRole: input.targetRole?.trim() || "Founding Full-Stack Engineer",
    preferredCities:
      input.preferredCities && input.preferredCities.length > 0
        ? input.preferredCities
        : cities.length > 0
        ? cities
        : ["Bengaluru"],
    preferredSectors: input.preferredSectors || [],
    extracted: {
      education,
      pastCompanies,
      skills,
      interests,
      highlights,
      cities,
    },
  };
}
