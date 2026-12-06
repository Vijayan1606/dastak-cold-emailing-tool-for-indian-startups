"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { OutreachRecord, RankedFounder } from "@/lib/types";

interface FoundersTableStepProps {
  founders: RankedFounder[];
  outreachMap: Record<string, OutreachRecord>;
  onSelectFounder: (founder: RankedFounder) => void;
}

export function FoundersTableStep({
  founders,
  outreachMap,
  onSelectFounder,
}: FoundersTableStepProps) {
  const [query, setQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("All");
  const [sectorFilter, setSectorFilter] = useState("All");
  const [stageFilter, setStageFilter] = useState("All");

  const cities = useMemo(
    () => ["All", ...Array.from(new Set(founders.map((f) => f.city)))],
    [founders]
  );
  const sectors = useMemo(
    () => ["All", ...Array.from(new Set(founders.map((f) => f.sector)))],
    [founders]
  );
  const stages = useMemo(
    () => ["All", ...Array.from(new Set(founders.map((f) => f.stage)))],
    [founders]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return founders.filter((f) => {
      if (cityFilter !== "All" && f.city !== cityFilter) return false;
      if (sectorFilter !== "All" && f.sector !== sectorFilter) return false;
      if (stageFilter !== "All" && f.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        f.founderName.toLowerCase().includes(q) ||
        f.startup.toLowerCase().includes(q) ||
        f.primaryConnection.toLowerCase().includes(q) ||
        f.education.some((e) => e.toLowerCase().includes(q)) ||
        f.techStackAndSkills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [founders, query, cityFilter, sectorFilter, stageFilter]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Step 2 · Indian Startups Directory
          </p>
          <h2 className="mt-1 font-serif text-3xl text-slate-900 sm:text-4xl">
            Founders — {filtered.length} ranked for you
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Ranked by shared alma mater, past companies, stack overlap, sector,
            and city. Click any founder to inspect their profile and draft an email.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search founder, startup, IIT, skill..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                cityFilter === city
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            {sectors.map((s) => (
              <option key={s} value={s}>
                Sector: {s}
              </option>
            ))}
          </select>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            {stages.map((st) => (
              <option key={st} value={st}>
                Stage: {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mapped-style Ranked People Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-3 py-3">Rank</th>
                <th className="px-3 py-3">Founder</th>
                <th className="hidden px-3 py-3 lg:table-cell">Role</th>
                <th className="px-3 py-3">Startup</th>
                <th className="hidden px-3 py-3 md:table-cell">City</th>
                <th className="px-3 py-3">Match</th>
                <th className="px-3 py-3">Connection</th>
                <th className="px-3 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((founder) => {
                const tracked = outreachMap[founder.id];
                const initials = founder.founderName
                  .split(" ")
                  .filter((p) => !p.startsWith("Dr."))
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join("");

                return (
                  <tr
                    key={founder.id}
                    onClick={() => onSelectFounder(founder)}
                    className="cursor-pointer transition hover:bg-blue-50/40"
                  >
                    <td className="px-3 py-3.5 font-mono text-xs font-semibold text-slate-500">
                      #{founder.rank}
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-xs font-semibold text-blue-700">
                          {initials}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900">
                            {founder.founderName}
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {founder.degree}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-3 py-3.5 text-xs text-slate-700 lg:table-cell">
                      {founder.role}
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <span>{founder.startup}</span>
                        <a
                          href={founder.website}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-slate-400 hover:text-blue-600"
                          title={`Visit ${founder.domain}`}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">
                          {founder.stage}
                        </span>
                        <span>{founder.sector}</span>
                      </div>
                    </td>
                    <td className="hidden px-3 py-3.5 text-xs text-slate-700 md:table-cell">
                      {founder.city}
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <div className="h-1.5 w-10 overflow-hidden rounded-full bg-slate-100 sm:w-14">
                          <div
                            className="h-full rounded-full bg-blue-600"
                            style={{ width: `${founder.matchScore}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-800">
                          {founder.matchScore}%
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                        {founder.primaryConnection}
                      </span>
                      {tracked && (
                        <span className="ml-1.5 inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                          {tracked.status.replace("_", " ")}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectFounder(founder);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        <span>Review</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-sm text-slate-500"
                  >
                    No startups match those filters. Try resetting city or sector.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
