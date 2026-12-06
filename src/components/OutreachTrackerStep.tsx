"use client";

import React, { useMemo, useState } from "react";
import { Download, ExternalLink, Inbox, Pencil } from "lucide-react";
import { OutreachRecord, OutreachStatus } from "@/lib/types";

interface OutreachTrackerStepProps {
  records: OutreachRecord[];
  onRecordsUpdated: (records: OutreachRecord[]) => void;
  onOpenFounder: (founderId: string) => void;
}

const STATUS_LABELS: Record<OutreachStatus, { label: string; style: string }> = {
  not_started: {
    label: "Not Started",
    style: "bg-slate-100 text-slate-700",
  },
  drafted: {
    label: "Drafted",
    style: "bg-blue-50 text-blue-700 border border-blue-200",
  },
  test_sent: {
    label: "Test Sent",
    style: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  },
  follow_up: {
    label: "Follow-up Due",
    style: "bg-amber-50 text-amber-800 border border-amber-200",
  },
  replied: {
    label: "Replied",
    style: "bg-purple-50 text-purple-700 border border-purple-200",
  },
};

export function OutreachTrackerStep({
  records,
  onRecordsUpdated,
  onOpenFounder,
}: OutreachTrackerStepProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const counts = useMemo(() => {
    return {
      total: records.length,
      drafted: records.filter((r) => r.status === "drafted").length,
      testSent: records.filter((r) => r.status === "test_sent").length,
      followUp: records.filter((r) => r.status === "follow_up").length,
      replied: records.filter((r) => r.status === "replied").length,
    };
  }, [records]);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return records;
    return records.filter((r) => r.status === statusFilter);
  }, [records, statusFilter]);

  const updateRecord = async (
    record: OutreachRecord,
    patch: Partial<OutreachRecord>
  ) => {
    const next = { ...record, ...patch };
    const res = await fetch("/api/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    const data = await res.json();
    if (res.ok && data.records) {
      onRecordsUpdated(data.records);
    }
  };

  const exportCsv = () => {
    const headers = [
      "Founder",
      "Startup",
      "Role",
      "City",
      "Status",
      "Subject",
      "Test Recipient",
      "Notes",
      "Updated At",
    ];
    const rows = records.map((r) =>
      [
        r.founderName,
        r.startup,
        r.role,
        r.city,
        r.status,
        r.subject,
        r.testRecipient || "",
        r.notes,
        r.updatedAt,
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dastak-outreach-pipeline.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Step 4 · Outreach Pipeline
          </p>
          <h2 className="mt-1 font-serif text-3xl text-slate-900 sm:text-4xl">
            Track outreach & follow-ups
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Keep track of every founder you drafted for, sent a test email to,
            or want to follow up with next.
          </p>
        </div>

        {records.length > 0 && (
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
        )}
      </div>

      {/* Metrics Row */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { key: "all", label: "Total Tracked", value: counts.total },
          { key: "drafted", label: "Drafted", value: counts.drafted },
          { key: "test_sent", label: "Test Sent", value: counts.testSent },
          { key: "follow_up", label: "Follow-up Due", value: counts.followUp },
          { key: "replied", label: "Replied", value: counts.replied },
        ].map((stat) => (
          <button
            key={stat.key}
            type="button"
            onClick={() => setStatusFilter(stat.key)}
            className={`rounded-xl border p-4 text-left transition ${
              statusFilter === stat.key
                ? "border-blue-600 bg-blue-50/50 shadow-sm"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div className="text-xs font-medium text-slate-500">{stat.label}</div>
            <div className="mt-1 font-serif text-3xl text-slate-900">
              {stat.value}
            </div>
          </button>
        ))}
      </div>

      {/* Pipeline Table */}
      {filtered.length > 0 ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-3 py-3">Founder & Startup</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Subject & Test Proof</th>
                  <th className="px-3 py-3">Notes</th>
                  <th className="px-3 py-3 text-right">Edit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((rec) => (
                  <tr key={rec.founderId} className="hover:bg-slate-50/70">
                    <td className="px-3 py-3.5">
                      <div className="font-semibold text-slate-900">
                        {rec.founderName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {rec.role} · {rec.startup} ({rec.city})
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <select
                        value={rec.status}
                        onChange={(e) =>
                          updateRecord(rec, {
                            status: e.target.value as OutreachStatus,
                          })
                        }
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold focus:outline-none ${
                          STATUS_LABELS[rec.status].style
                        }`}
                      >
                        <option value="drafted">Drafted</option>
                        <option value="test_sent">Test Sent</option>
                        <option value="follow_up">Follow-up Due</option>
                        <option value="replied">Replied</option>
                      </select>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="max-w-[210px] truncate text-xs font-medium text-slate-800">
                        {rec.subject}
                      </div>
                      {rec.etherealPreviewUrl && (
                        <a
                          href={rec.etherealPreviewUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline"
                        >
                          <span>Ethereal test receipt</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      <input
                        type="text"
                        defaultValue={rec.notes}
                        onBlur={(e) => {
                          if (e.target.value !== rec.notes) {
                            updateRecord(rec, { notes: e.target.value });
                          }
                        }}
                        placeholder="Add follow-up note..."
                        className="w-full min-w-[130px] rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-700 focus:border-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="px-3 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenFounder(rec.founderId)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Open</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-12 text-center">
          <Inbox className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 font-serif text-xl text-slate-900">
            No outreach tracked yet
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Pick a founder in Step 2, review the grounded draft, and click
            &ldquo;Save draft&rdquo; or &ldquo;Send test to self&rdquo;.
          </p>
        </div>
      )}
    </section>
  );
}
