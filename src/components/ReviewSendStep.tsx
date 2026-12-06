"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  RefreshCw,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { DraftTone } from "@/lib/emailComposer";
import {
  EmailDraft,
  MxVerificationResult,
  OutreachRecord,
  RankedFounder,
  UserBackground,
} from "@/lib/types";

interface ReviewSendStepProps {
  profile: UserBackground;
  founders: RankedFounder[];
  selectedFounder: RankedFounder;
  onSelectFounder: (founder: RankedFounder) => void;
  onBackToTable: () => void;
  onOutreachUpdated: (records: OutreachRecord[]) => void;
}

export function ReviewSendStep({
  profile,
  founders,
  selectedFounder,
  onSelectFounder,
  onBackToTable,
  onOutreachUpdated,
}: ReviewSendStepProps) {
  const [tone, setTone] = useState<DraftTone>("shared-roots");
  const [useOllama, setUseOllama] = useState(false);
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [generating, setGenerating] = useState(false);

  const [testRecipient, setTestRecipient] = useState(
    profile.email && !profile.email.endsWith("example.edu")
      ? profile.email
      : ""
  );
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState<{
    message: string;
    previewUrl?: string;
    isError?: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const [mxLoading, setMxLoading] = useState(false);
  const [mxResult, setMxResult] = useState<MxVerificationResult | null>(null);

  const currentIdx = founders.findIndex((f) => f.id === selectedFounder.id);

  const generateDraft = async (
    founder: RankedFounder,
    selectedTone: DraftTone,
    ollamaFlag: boolean
  ) => {
    setGenerating(true);
    setSendResult(null);
    try {
      const res = await fetch("/api/email/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          founder,
          tone: selectedTone,
          useOllama: ollamaFlag,
        }),
      });
      const data = await res.json();
      if (res.ok && data.draft) {
        setDraft(data.draft);
        setSubject(data.draft.subject);
        setBody(data.draft.body);
      }
    } finally {
      setGenerating(false);
    }
  };

  useEffect(() => {
    setMxResult(null);
    generateDraft(selectedFounder, tone, useOllama);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFounder.id]);

  const handleToneChange = (nextTone: DraftTone) => {
    setTone(nextTone);
    generateDraft(selectedFounder, nextTone, useOllama);
  };

  const handleSaveDraft = async () => {
    const res = await fetch("/api/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        founderId: selectedFounder.id,
        founderName: selectedFounder.founderName,
        startup: selectedFounder.startup,
        domain: selectedFounder.domain,
        role: selectedFounder.role,
        city: selectedFounder.city,
        status: "drafted",
        subject,
        body,
        notes: `Draft saved (${draft?.angleUsed || tone})`,
      }),
    });
    const data = await res.json();
    if (res.ok && data.records) {
      onOutreachUpdated(data.records);
      setSendResult({
        message: "Draft saved to your Outreach Tracker.",
      });
    }
  };

  const handleTestSend = async () => {
    setSending(true);
    setSendResult(null);
    try {
      const res = await fetch("/api/email/test-send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testRecipient,
          founderId: selectedFounder.id,
          founderName: selectedFounder.founderName,
          startup: selectedFounder.startup,
          domain: selectedFounder.domain,
          role: selectedFounder.role,
          city: selectedFounder.city,
          subject,
          body,
          senderName: profile.fullName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSendResult({
          message: data.error || "Test send failed.",
          isError: true,
        });
        return;
      }

      if (data.records) {
        onOutreachUpdated(data.records);
      }
      setSendResult({
        message:
          data.sentMode === "ethereal"
            ? `Safe test email delivered to Ethereal sandbox for ${testRecipient}.`
            : `Safe test draft logged for ${testRecipient} (offline preview mode).`,
        previewUrl: data.etherealPreviewUrl,
      });
    } catch {
      setSendResult({
        message: "Failed to run test send.",
        isError: true,
      });
    } finally {
      setSending(false);
    }
  };

  const handleCheckMx = async () => {
    setMxLoading(true);
    try {
      const res = await fetch("/api/email/verify-mx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: selectedFounder.domain,
          firstName: selectedFounder.firstName,
          lastName: selectedFounder.lastName,
          emailPattern: selectedFounder.emailPattern,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMxResult(data);
      }
    } finally {
      setMxLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadEml = () => {
    const eml = [
      `Subject: ${subject}`,
      `X-Dastak-Target: ${selectedFounder.founderName} <${selectedFounder.domain}>`,
      `Content-Type: text/plain; charset=utf-8`,
      "",
      body,
    ].join("\r\n");
    const blob = new Blob([eml], { type: "message/rfc822" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedFounder.startup.toLowerCase().replace(/\s+/g, "-")}-draft.eml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const userEduLower = profile.extracted.education.map((e) => e.toLowerCase());
  const userCompaniesLower = profile.extracted.pastCompanies.map((c) =>
    c.toLowerCase()
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Top Navigation Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToTable}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Founders</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">
            Rank #{selectedFounder.rank} of {founders.length} ·{" "}
            <strong className="text-slate-800">
              {selectedFounder.matchScore}% match
            </strong>
          </span>
          <button
            type="button"
            disabled={currentIdx <= 0}
            onClick={() => onSelectFounder(founders[currentIdx - 1])}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            title="Previous founder"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={currentIdx >= founders.length - 1}
            onClick={() => onSelectFounder(founders[currentIdx + 1])}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            title="Next founder"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mapped-style Split-Pane Frame */}
      <div className="sky-frame-gradient rounded-2xl border border-slate-200 p-3 sm:p-5">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* LEFT PANE: Email Composer */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-serif text-2xl text-slate-900">
                    Review & send email
                  </h2>
                  <p className="text-xs text-slate-500">
                    Personalised to{" "}
                    <strong className="text-slate-700">
                      {selectedFounder.founderName}
                    </strong>{" "}
                    at {selectedFounder.startup}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "shared-roots", label: "Shared Roots" },
                      { id: "builder-pitch", label: "Builder Pitch" },
                      { id: "concise-ask", label: "Concise Ask" },
                    ] as { id: DraftTone; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleToneChange(item.id)}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                        tone === item.id
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grounding Banner */}
              {draft && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-blue-900">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                    <span className="font-semibold">Grounded in:</span>
                    {draft.groundingFacts.map((fact) => (
                      <span
                        key={fact}
                        className="rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-medium text-blue-800 shadow-sm"
                      >
                        {fact}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="flex cursor-pointer items-center gap-1 text-[11px] text-slate-600">
                      <input
                        type="checkbox"
                        checked={useOllama}
                        onChange={(e) => {
                          setUseOllama(e.target.checked);
                          generateDraft(selectedFounder, tone, e.target.checked);
                        }}
                        className="rounded border-slate-300 text-blue-600"
                      />
                      <span>Local Ollama</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => generateDraft(selectedFounder, tone, useOllama)}
                      disabled={generating}
                      className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      <RefreshCw
                        className={`h-3 w-3 ${generating ? "animate-spin" : ""}`}
                      />
                      <span>Regenerate</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Subject */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Body */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Email Body
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {body.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>
                <textarea
                  rows={10}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 p-3 text-sm leading-relaxed text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Attached resume pill + copy/eml utilities */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                  <FileText className="h-3.5 w-3.5 text-blue-600" />
                  {profile.resumeFileName || `${profile.fullName}_Resume.pdf`}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadEml}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>.eml</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Save draft
                  </button>
                </div>
              </div>
            </div>

            {/* Safe Test Send Panel */}
            <div className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/60 p-4">
              <div className="flex items-start gap-2 text-xs text-amber-900">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <span className="font-semibold">
                    Assignment Safe Test Send:
                  </span>{" "}
                  Real founder domains are blocked in assignment mode. Enter
                  your own email to send yourself a live test email via
                  Nodemailer Ethereal (zero API keys).
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={testRecipient}
                  onChange={(e) => setTestRecipient(e.target.value)}
                  placeholder="your.email@gmail.com"
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={handleTestSend}
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{sending ? "Sending test..." : "Send test to self"}</span>
                </button>
              </div>

              {sendResult && (
                <div
                  className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
                    sendResult.isError
                      ? "border-red-200 bg-red-50 text-red-700"
                      : "border-emerald-200 bg-emerald-50 text-emerald-800"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span>{sendResult.message}</span>
                    {sendResult.previewUrl && (
                      <a
                        href={sendResult.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-blue-700 underline"
                      >
                        <span>Open live email preview</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANE: Founder & Startup Profile + Email Finder/MX Check */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <div className="border-b border-slate-100 pb-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl text-slate-900">
                    {selectedFounder.founderName}
                  </h3>
                  <p className="text-sm font-medium text-slate-700">
                    {selectedFounder.role} ·{" "}
                    <a
                      href={selectedFounder.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {selectedFounder.startup}
                    </a>
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  {selectedFounder.stage}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{selectedFounder.city}</span>
                <span>·</span>
                <span>{selectedFounder.sector}</span>
                <span>·</span>
                <span>Team {selectedFounder.teamSize}</span>
                <span>·</span>
                <span>Founded {selectedFounder.foundedYear}</span>
              </div>

              <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                <strong className="text-slate-900">What they build:</strong>{" "}
                {selectedFounder.whatTheyBuild}
                <br />
                <strong className="mt-1 inline-block text-slate-900">
                  Why work here:
                </strong>{" "}
                {selectedFounder.whyWorkHere}
              </p>
            </div>

            {/* Experience & Education */}
            <div className="space-y-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Building2 className="h-3.5 w-3.5" />
                <span>Career Experience</span>
              </div>
              <div className="space-y-2">
                {selectedFounder.experience.map((exp, idx) => {
                  const isCompanyOverlap = userCompaniesLower.some((c) =>
                    exp.company.toLowerCase().includes(c)
                  );
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                        isCompanyOverlap
                          ? "border-blue-200 bg-blue-50/70"
                          : "border-slate-100 bg-slate-50/60"
                      }`}
                    >
                      <div>
                        <span className="font-semibold text-slate-900">
                          {exp.company}
                        </span>
                        <span className="text-slate-500"> · {exp.role}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedFounder.education.map((edu) => {
                  const isOverlap = userEduLower.some(
                    (u) =>
                      u === edu.toLowerCase() ||
                      u.includes(edu.toLowerCase()) ||
                      edu.toLowerCase().includes(u)
                  );
                  return (
                    <span
                      key={edu}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                        isOverlap
                          ? "border border-blue-300 bg-blue-50 text-blue-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {edu}
                      {isOverlap ? " (Shared)" : ""}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Stack & Communities */}
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Stack & Communities
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedFounder.techStackAndSkills.map((tag) => {
                  const isMatch = profile.extracted.skills.some(
                    (s) => s.toLowerCase() === tag.toLowerCase()
                  );
                  return (
                    <span
                      key={tag}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                        isMatch
                          ? "border border-blue-200 bg-blue-50 text-blue-700"
                          : "border border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      {tag}
                    </span>
                  );
                })}
                {selectedFounder.interestsAndCommunities.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="pt-1 text-[11px] text-slate-400">
                Source: {selectedFounder.sourceNote}
              </p>
            </div>

            {/* Founder Email Pattern & Live DNS MX Check */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-slate-900">
                    Email Pattern & Live DNS Check
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckMx}
                  disabled={mxLoading}
                  className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                >
                  <Globe className="h-3 w-3" />
                  <span>{mxLoading ? "Checking DNS..." : "Verify Domain MX"}</span>
                </button>
              </div>

              <p className="mt-1.5 text-[11px] text-slate-500">
                Pattern format:{" "}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-slate-800">
                  {selectedFounder.emailPattern.replace(
                    "{domain}",
                    selectedFounder.domain
                  )}
                </code>{" "}
                (never auto-emailed in assignment mode)
              </p>

              {mxResult && (
                <div className="mt-3 space-y-2 rounded-lg border border-slate-200 bg-white p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{mxResult.confidenceLabel}</span>
                  </div>
                  {mxResult.mxRecords.length > 0 && (
                    <div className="font-mono text-[11px] text-slate-500">
                      MX: {mxResult.mxRecords[0].exchange} (pri{" "}
                      {mxResult.mxRecords[0].priority})
                    </div>
                  )}
                  <div className="pt-1">
                    <span className="text-[11px] font-medium text-slate-500">
                      Candidate permutations:
                    </span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {mxResult.candidatePatterns.map((p) => (
                        <code
                          key={p}
                          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700"
                        >
                          {p}
                        </code>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
