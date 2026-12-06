export type OutreachStatus =
  | "not_started"
  | "drafted"
  | "test_sent"
  | "follow_up"
  | "replied";

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  note?: string;
}

export interface FounderStartupRecord {
  id: string;
  founderName: string;
  firstName: string;
  lastName: string;
  role: string;
  startup: string;
  domain: string;
  website: string;
  city: "Bengaluru" | "Mumbai" | "Delhi NCR" | "Hyderabad" | "Chennai" | "Pune";
  sector:
    | "AI & Agents"
    | "DevTools & Open Source"
    | "Fintech & Payments"
    | "Consumer & Health"
    | "SpaceTech & DeepTech"
    | "B2B SaaS";
  stage: "Seed (YC)" | "Seed (Surge)" | "Seed" | "Series A" | "Series B" | "Growth";
  foundedYear: number;
  teamSize: string;
  education: string[];
  degree: string;
  pastCompanies: string[];
  experience: ExperienceItem[];
  techStackAndSkills: string[];
  interestsAndCommunities: string[];
  whatTheyBuild: string;
  whyWorkHere: string;
  emailPattern: string;
  sourceNote: string;
}

export interface UserBackground {
  fullName: string;
  email: string;
  resumeFileName?: string;
  rawResumeText: string;
  outsideActivitiesText: string;
  targetRole: string;
  preferredCities: string[];
  preferredSectors: string[];
  extracted: {
    education: string[];
    pastCompanies: string[];
    skills: string[];
    interests: string[];
    highlights: string[];
    cities: string[];
  };
}

export interface MatchReason {
  category:
    | "Alma Mater"
    | "Past Company"
    | "Shared Skill / Stack"
    | "Sector Fit"
    | "City Match"
    | "Community & Interest";
  label: string;
  weight: number;
}

export interface RankedFounder extends FounderStartupRecord {
  rank: number;
  matchScore: number;
  primaryConnection: string;
  reasons: MatchReason[];
  whyRelevantSummary: string;
}

export interface EmailDraft {
  founderId: string;
  subject: string;
  body: string;
  angleUsed: string;
  groundingFacts: string[];
  generatedBy: "grounded-composer" | "ollama-local";
  updatedAt: string;
}

export interface OutreachRecord {
  founderId: string;
  founderName: string;
  startup: string;
  domain: string;
  role: string;
  city: string;
  status: OutreachStatus;
  subject: string;
  body: string;
  testRecipient?: string;
  etherealPreviewUrl?: string;
  sentMode?: "ethereal" | "smtp" | "local-preview";
  notes: string;
  updatedAt: string;
}

export interface MxVerificationResult {
  domain: string;
  hasMx: boolean;
  provider: string;
  mxRecords: { exchange: string; priority: number }[];
  candidatePatterns: string[];
  recommendedPattern: string;
  confidenceLabel: string;
  checkedAt: string;
}
