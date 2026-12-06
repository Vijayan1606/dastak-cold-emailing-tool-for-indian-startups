"use client";

import React, { useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  FileText,
  GraduationCap,
  MapPin,
  Sparkles,
  Upload,
  Wrench,
} from "lucide-react";
import { SAMPLE_PERSONAS, SamplePersona } from "@/lib/samplePersonas";
import { UserBackground } from "@/lib/types";

interface BackgroundStepProps {
  profile: UserBackground | null;
  onProfileReady: (profile: UserBackground, autoAdvance?: boolean) => void;
  isRanking: boolean;
}

const CITY_OPTIONS = ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Chennai", "Pune"];
const SECTOR_OPTIONS = [
  "AI & Agents",
  "DevTools & Open Source",
  "Fintech & Payments",
  "Consumer & Health",
  "SpaceTech & DeepTech",
  "B2B SaaS",
];

export function BackgroundStep({
  profile,
  onProfileReady,
  isRanking,
}: BackgroundStepProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fullName, setFullName] = useState(profile?.fullName || "");
  const [email, setEmail] = useState(profile?.email || "");
  const [targetRole, setTargetRole] = useState(
    profile?.targetRole || "Founding Full-Stack Engineer"
  );
  const [rawResumeText, setRawResumeText] = useState(
    profile?.rawResumeText || SAMPLE_PERSONAS[0].rawResumeText
  );
  const [outsideActivitiesText, setOutsideActivitiesText] = useState(
    profile?.outsideActivitiesText || SAMPLE_PERSONAS[0].outsideActivitiesText
  );
  const [resumeFileName, setResumeFileName] = useState<string | undefined>(
    profile?.resumeFileName || SAMPLE_PERSONAS[0].resumeFileName
  );
  const [preferredCities, setPreferredCities] = useState<string[]>(
    profile?.preferredCities || SAMPLE_PERSONAS[0].preferredCities
  );
  const [preferredSectors, setPreferredSectors] = useState<string[]>(
    profile?.preferredSectors || SAMPLE_PERSONAS[0].preferredSectors
  );
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync default sample name/email on initial mount if empty
  React.useEffect(() => {
    if (!profile && !fullName) {
      setFullName(SAMPLE_PERSONAS[0].fullName);
      setEmail(SAMPLE_PERSONAS[0].email);
    }
  }, [profile, fullName]);

  const toggleItem = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    setter(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  const applySamplePersona = async (persona: SamplePersona) => {
    setError(null);
    setFullName(persona.fullName);
    setEmail(persona.email);
    setTargetRole(persona.targetRole);
    setRawResumeText(persona.rawResumeText);
    setOutsideActivitiesText(persona.outsideActivitiesText);
    setResumeFileName(persona.resumeFileName);
    setPreferredCities(persona.preferredCities);
    setPreferredSectors(persona.preferredSectors);

    await runParse(
      {
        fullName: persona.fullName,
        email: persona.email,
        targetRole: persona.targetRole,
        rawResumeText: persona.rawResumeText,
        outsideActivitiesText: persona.outsideActivitiesText,
        resumeFileName: persona.resumeFileName,
        preferredCities: persona.preferredCities,
        preferredSectors: persona.preferredSectors,
      },
      false
    );
  };

  const runParse = async (
    payload: {
      fullName: string;
      email: string;
      targetRole: string;
      rawResumeText: string;
      outsideActivitiesText: string;
      resumeFileName?: string;
      preferredCities: string[];
      preferredSectors: string[];
    },
    autoAdvance: boolean
  ) => {
    setParsing(true);
    setError(null);
    try {
      const res = await fetch("/api/resume/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to parse background.");
        return;
      }
      onProfileReady(data.profile, autoAdvance);
    } catch {
      setError("Network error while extracting background facts.");
    } finally {
      setParsing(false);
    }
  };

  const handleFileUpload = async (file: File) => {
    setParsing(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("targetRole", targetRole);
      formData.append("outsideActivitiesText", outsideActivitiesText);
      formData.append("preferredCities", preferredCities.join(","));
      formData.append("preferredSectors", preferredSectors.join(","));

      const res = await fetch("/api/resume/parse", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not parse uploaded file.");
        return;
      }
      const parsed: UserBackground = data.profile;
      setResumeFileName(parsed.resumeFileName);
      setRawResumeText(parsed.rawResumeText);
      if (parsed.fullName) setFullName(parsed.fullName);
      if (parsed.email) setEmail(parsed.email);
      onProfileReady(parsed, false);
    } catch {
      setError("Failed to upload and read resume.");
    } finally {
      setParsing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await runParse(
      {
        fullName,
        email,
        targetRole,
        rawResumeText,
        outsideActivitiesText,
        resumeFileName,
        preferredCities,
        preferredSectors,
      },
      true
    );
  };

  return (
    <div>
      {/* Atmospheric Mapped-inspired Hero Header */}
      <section className="sky-hero-gradient border-b border-slate-200/70 px-4 pb-10 pt-10 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-blue-700 shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>30 Verified Indian Startups · Zero API Keys · Safe Test Send</span>
          </div>
          <h1 className="font-serif text-4xl tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            AI-Powered Outreach for{" "}
            <span className="italic text-blue-700">Indian Startups</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Upload your CV and tell us what you build. Dastak extracts your real
            background, ranks 30 Indian startup founders by what you have in
            common, and drafts grounded cold emails you review before sending.
          </p>

          {/* 1-click sample builder profiles */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              Try a sample profile:
            </span>
            {SAMPLE_PERSONAS.map((persona) => (
              <button
                key={persona.id}
                type="button"
                onClick={() => applySamplePersona(persona)}
                className="rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-700"
              >
                {persona.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Step 1 Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Form: Upload Resume & Answers */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-serif text-2xl text-slate-900">
                  1. Add your background
                </h2>
                <p className="text-xs text-slate-500">
                  Parsed locally with zero external LLM calls or data leaks.
                </p>
              </div>
              {resumeFileName && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                  <FileText className="h-3.5 w-3.5" />
                  {resumeFileName}
                </span>
              )}
            </div>

            {/* PDF / TXT Drag & Drop */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const dropped = e.dataTransfer.files?.[0];
                if (dropped) handleFileUpload(dropped);
              }}
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-5 text-center transition hover:border-blue-400 hover:bg-blue-50/40"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
              />
              <Upload className="mx-auto h-6 w-6 text-blue-600" />
              <p className="mt-2 text-sm font-medium text-slate-800">
                Drop your PDF or TXT resume here, or click to upload
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Or edit your resume text directly below
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Your Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Target Role
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="Founding Full-Stack Engineer"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Resume Text (Extracted or Pasted)
              </label>
              <textarea
                rows={6}
                value={rawResumeText}
                onChange={(e) => setRawResumeText(e.target.value)}
                placeholder="Paste your CV text (college, internships, projects, skills)..."
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 font-mono text-xs leading-relaxed text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                What do you build or care about outside classes / work?
              </label>
              <textarea
                rows={2}
                value={outsideActivitiesText}
                onChange={(e) => setOutsideActivitiesText(e.target.value)}
                placeholder="Hackathons, open-source projects, communities, side quests..."
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Preferred Startup Cities
                </label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CITY_OPTIONS.map((city) => {
                    const active = preferredCities.includes(city);
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() =>
                          toggleItem(preferredCities, setPreferredCities, city)
                        }
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                          active
                            ? "bg-blue-600 text-white"
                            : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {city}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Target Sectors
                </label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SECTOR_OPTIONS.map((sector) => {
                    const active = preferredSectors.includes(sector);
                    return (
                      <button
                        key={sector}
                        type="button"
                        onClick={() =>
                          toggleItem(preferredSectors, setPreferredSectors, sector)
                        }
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                          active
                            ? "bg-blue-600 text-white"
                            : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {sector}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  runParse(
                    {
                      fullName,
                      email,
                      targetRole,
                      rawResumeText,
                      outsideActivitiesText,
                      resumeFileName,
                      preferredCities,
                      preferredSectors,
                    },
                    false
                  )
                }
                disabled={parsing}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {parsing ? "Extracting..." : "Refresh extracted facts"}
              </button>

              <button
                type="submit"
                disabled={parsing || isRanking}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60"
              >
                <span>
                  {parsing || isRanking
                    ? "Matching founders..."
                    : "Find matching founders"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Right Card: "What Dastak Read" (Mapped signature card) */}
          <div className="lg:col-span-5">
            <div className="sky-frame-gradient rounded-2xl border border-slate-200 p-4 sm:p-5">
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-serif text-xl text-slate-900">
                      What Dastak read
                    </h3>
                    <p className="text-xs text-slate-500">
                      Only verified facts below are used for ranking & emails.
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Grounded
                  </span>
                </div>

                {profile ? (
                  <div className="mt-4 space-y-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        From your resume
                      </p>
                      <div className="mt-2.5 space-y-3 text-sm">
                        <div className="flex items-start gap-2.5">
                          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <div>
                            <span className="text-xs font-medium text-slate-500">
                              Education
                            </span>
                            <div className="mt-1 flex flex-wrap gap-1.5">
                              {profile.extracted.education.length > 0 ? (
                                profile.extracted.education.map((edu) => (
                                  <span
                                    key={edu}
                                    className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-800"
                                  >
                                    {edu}
                                  </span>
                                ))
                              ) : (
                                <span className="text-xs text-slate-400">
                                  None detected yet
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <div>
                            <span className="text-xs font-medium text-slate-500">
                              Past Companies & Experience
                            </span>
                            <div className="mt-1 flex flex-wrap gap-1.5">
                              {profile.extracted.pastCompanies.length > 0 ? (
                                profile.extracted.pastCompanies.map((c) => (
                                  <span
                                    key={c}
                                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-800"
                                  >
                                    {c}
                                  </span>
                                ))
                              ) : (
                                <span className="text-xs text-slate-400">
                                  Add internships or companies in your CV
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <div>
                            <span className="text-xs font-medium text-slate-500">
                              Skills & Stack
                            </span>
                            <div className="mt-1 flex flex-wrap gap-1.5">
                              {profile.extracted.skills.length > 0 ? (
                                profile.extracted.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700"
                                  >
                                    {skill}
                                  </span>
                                ))
                              ) : (
                                <span className="text-xs text-slate-400">
                                  No stack keywords detected
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        From your answers
                      </p>
                      <div className="mt-2.5 space-y-2.5 text-sm">
                        <div className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                          <div className="text-xs text-slate-700">
                            <span className="font-semibold text-slate-900">
                              {profile.targetRole}
                            </span>{" "}
                            ·{" "}
                            {profile.preferredCities.join(", ") || "Pan-India"}
                          </div>
                        </div>

                        {profile.extracted.interests.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pl-6">
                            {profile.extracted.interests.map((interest) => (
                              <span
                                key={interest}
                                className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800"
                              >
                                {interest}
                              </span>
                            ))}
                          </div>
                        )}

                        {profile.extracted.highlights.length > 0 && (
                          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                            <p className="mb-1.5 font-semibold text-slate-800">
                              Proof points available for emails:
                            </p>
                            <ul className="list-disc space-y-1 pl-4">
                              {profile.extracted.highlights.slice(0, 3).map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="py-8 text-center text-sm text-slate-500">
                    Loading extracted profile facts...
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
