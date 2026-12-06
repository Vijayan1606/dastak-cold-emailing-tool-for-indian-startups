"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BackgroundStep } from "@/components/BackgroundStep";
import { FoundersTableStep } from "@/components/FoundersTableStep";
import { AppStep, Navbar } from "@/components/Navbar";
import { OutreachTrackerStep } from "@/components/OutreachTrackerStep";
import { ReviewSendStep } from "@/components/ReviewSendStep";
import { SAMPLE_PERSONAS } from "@/lib/samplePersonas";
import { OutreachRecord, RankedFounder, UserBackground } from "@/lib/types";

export default function HomePage() {
  const [activeStep, setActiveStep] = useState<AppStep>("background");
  const [profile, setProfile] = useState<UserBackground | null>(null);
  const [rankedFounders, setRankedFounders] = useState<RankedFounder[]>([]);
  const [selectedFounderId, setSelectedFounderId] = useState<string | null>(
    null
  );
  const [outreachRecords, setOutreachRecords] = useState<OutreachRecord[]>([]);
  const [isRanking, setIsRanking] = useState(false);

  const runRanking = async (
    nextProfile: UserBackground,
    autoAdvance = false
  ) => {
    setProfile(nextProfile);
    setIsRanking(true);
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: nextProfile }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.ranked)) {
        setRankedFounders(data.ranked);
        if (!selectedFounderId && data.ranked.length > 0) {
          setSelectedFounderId(data.ranked[0].id);
        }
        if (autoAdvance) {
          setActiveStep("founders");
        }
      }
    } finally {
      setIsRanking(false);
    }
  };

  // Initial load: parse default sample persona + load saved outreach records
  useEffect(() => {
    const init = async () => {
      try {
        const [parseRes, outreachRes] = await Promise.all([
          fetch("/api/resume/parse", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(SAMPLE_PERSONAS[0]),
          }),
          fetch("/api/outreach"),
        ]);

        if (parseRes.ok) {
          const parsedData = await parseRes.json();
          if (parsedData.profile) {
            await runRanking(parsedData.profile, false);
          }
        }
        if (outreachRes.ok) {
          const outreachData = await outreachRes.json();
          if (Array.isArray(outreachData.records)) {
            setOutreachRecords(outreachData.records);
          }
        }
      } catch {
        // Ignore transient init errors
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const outreachMap = useMemo(() => {
    const map: Record<string, OutreachRecord> = {};
    for (const r of outreachRecords) {
      map[r.founderId] = r;
    }
    return map;
  }, [outreachRecords]);

  const selectedFounder = useMemo(() => {
    if (rankedFounders.length === 0) return null;
    return (
      rankedFounders.find((f) => f.id === selectedFounderId) ||
      rankedFounders[0]
    );
  }, [rankedFounders, selectedFounderId]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar
        activeStep={activeStep}
        onSelectStep={setActiveStep}
        hasProfile={Boolean(profile)}
        rankedCount={rankedFounders.length}
        trackedCount={outreachRecords.length}
      />

      <main className="flex-1">
        {activeStep === "background" && (
          <BackgroundStep
            profile={profile}
            onProfileReady={(nextProfile, autoAdvance) =>
              runRanking(nextProfile, autoAdvance)
            }
            isRanking={isRanking}
          />
        )}

        {activeStep === "founders" && (
          <FoundersTableStep
            founders={rankedFounders}
            outreachMap={outreachMap}
            onSelectFounder={(founder) => {
              setSelectedFounderId(founder.id);
              setActiveStep("review");
            }}
          />
        )}

        {activeStep === "review" && profile && selectedFounder && (
          <ReviewSendStep
            profile={profile}
            founders={rankedFounders}
            selectedFounder={selectedFounder}
            onSelectFounder={(founder) => setSelectedFounderId(founder.id)}
            onBackToTable={() => setActiveStep("founders")}
            onOutreachUpdated={setOutreachRecords}
          />
        )}

        {activeStep === "tracker" && (
          <OutreachTrackerStep
            records={outreachRecords}
            onRecordsUpdated={setOutreachRecords}
            onOpenFounder={(founderId) => {
              setSelectedFounderId(founderId);
              setActiveStep("review");
            }}
          />
        )}
      </main>

      {/* Mapped-inspired Dark Midnight Footer */}
      <footer className="mt-16 bg-midnight px-4 py-10 text-slate-300 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-blue-600">
                <span className="h-2.5 w-2.5 -skew-x-12 rounded-[2px] border-2 border-white" />
              </span>
              <span className="text-lg font-semibold text-white">dastak</span>
            </div>
            <p className="mt-2 max-w-md text-xs text-slate-400">
              Built for the Proofr Founding Full-Stack Internship assignment,
              inspired by mpped.com. Uses 30 publicly sourced Indian startups,
              deterministic grounding, live DNS MX verification, and safe
              Ethereal test sending — with zero API keys.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => setActiveStep("background")}
              className="hover:text-white"
            >
              1. Background
            </button>
            <button
              type="button"
              onClick={() => profile && setActiveStep("founders")}
              className="hover:text-white"
            >
              2. Founders (30)
            </button>
            <button
              type="button"
              onClick={() => profile && setActiveStep("review")}
              className="hover:text-white"
            >
              3. Review & Send
            </button>
            <button
              type="button"
              onClick={() => setActiveStep("tracker")}
              className="hover:text-white"
            >
              4. Tracker
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
