"use client";

import React from "react";
import { Check, ShieldCheck } from "lucide-react";

export type AppStep = "background" | "founders" | "review" | "tracker";

interface NavbarProps {
  activeStep: AppStep;
  onSelectStep: (step: AppStep) => void;
  hasProfile: boolean;
  rankedCount: number;
  trackedCount: number;
}

const STEPS: { id: AppStep; number: number; label: string }[] = [
  { id: "background", number: 1, label: "Your Background" },
  { id: "founders", number: 2, label: "Find Founders" },
  { id: "review", number: 3, label: "Review & Send" },
  { id: "tracker", number: 4, label: "Track Outreach" },
];

export function Navbar({
  activeStep,
  onSelectStep,
  hasProfile,
  rankedCount,
  trackedCount,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectStep("background")}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 shadow-sm shadow-blue-600/20 transition-transform group-hover:scale-105">
            <span className="h-3.5 w-3.5 -skew-x-12 rounded-[3px] border-2 border-white" />
          </span>
          <span className="text-xl font-semibold tracking-tight text-slate-900">
            dastak
          </span>
          <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 sm:inline-block">
            India Startups
          </span>
        </button>

        <nav
          aria-label="Workflow steps"
          className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50/90 p-1"
        >
          {STEPS.map((step) => {
            const isActive = activeStep === step.id;
            const isDisabled =
              !hasProfile && (step.id === "founders" || step.id === "review");
            const badge =
              step.id === "founders" && rankedCount > 0
                ? `${rankedCount}`
                : step.id === "tracker" && trackedCount > 0
                ? `${trackedCount}`
                : null;

            return (
              <button
                key={step.id}
                type="button"
                disabled={isDisabled}
                onClick={() => onSelectStep(step.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : isDisabled
                    ? "cursor-not-allowed text-slate-400"
                    : "text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : hasProfile && step.id === "background"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {hasProfile && step.id === "background" && !isActive ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    step.number
                  )}
                </span>
                <span className="hidden md:inline">{step.label}</span>
                <span className="md:hidden">
                  {step.label.split(" ")[0]}
                </span>
                {badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/80 text-slate-700"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 lg:flex">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>Safe Mode · Zero API Keys</span>
        </div>
      </div>
    </header>
  );
}
