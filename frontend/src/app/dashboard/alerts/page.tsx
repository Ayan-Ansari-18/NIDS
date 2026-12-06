"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { useNids } from "@/components/NidsProvider";
import {
  type AlertStatus,
  type Severity,
  SEVERITY_DOT,
  SEVERITY_TEXT,
  STATUS_PILL,
} from "@/lib/nids-data";

function csvCell(value: string) {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export default function AlertsPage() {
  const { alerts, updateAlertStatus } = useNids();
  const [selectedId, setSelectedId] = useState<string>(alerts[0]?.id ?? "");
  const [statusFilter, setStatusFilter] = useState<"All" | AlertStatus>("All");
  const [severityFilter, setSeverityFilter] = useState<"All" | Severity>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return alerts.filter((item) => {
      const okStatus = statusFilter === "All" || item.status === statusFilter;
      const okSeverity =
        severityFilter === "All" || item.severity === severityFilter;
      const okQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      return okStatus && okSeverity && okQuery;
    });
  }, [alerts, statusFilter, severityFilter, query]);

  const selected =
    filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? null;

  function exportCsv() {
    const headers = [
      "ID",
      "Severity",
      "Title",
      "Source",
      "Target",
      "Protocol",
      "Detector",
      "Status",
      "Time",
    ];
    const rows = filtered.map((a) =>
      [
        a.id,
        a.severity,
        a.title,
        a.source,
        a.target,
        a.protocol,
        a.detector,
        a.status,
        a.time,
      ].map(csvCell)
    );
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nids-alerts.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <DashboardShell
      title="Alerts & Triage"
      subtitle="Filter threats, read plain-English explanations, and update investigation status."
      actions={
        <button
          type="button"
          disabled={filtered.length === 0}
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Export CSV</span>
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Filterable Alert Feed */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090d16]/70 backdrop-blur-xl lg:col-span-7">
          <div className="space-y-3 border-b border-white/[0.08] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {(["All", "Open", "Investigating", "Resolved"] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setStatusFilter(tab)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        statusFilter === tab
                          ? "bg-white text-slate-950"
                          : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              <select
                aria-label="Filter by severity"
                value={severityFilter}
                onChange={(e) =>
                  setSeverityFilter(e.target.value as "All" | Severity)
                }
                className="rounded-lg border border-white/[0.1] bg-[#090d16] px-2.5 py-1 text-xs text-slate-200 focus:outline-none"
              >
                <option value="All">All Severities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by attack, IP address, or alert ID..."
                className="w-full rounded-lg border border-white/[0.08] bg-black/30 py-2 pr-3 pl-9 text-xs text-slate-200 placeholder:text-slate-500 focus:border-white/30 focus:outline-none"
              />
            </div>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-400">
                No alerts match your current filters.
              </div>
            ) : (
              filtered.map((alert) => {
                const isSelected = selected?.id === alert.id;
                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => setSelectedId(alert.id)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition ${
                      isSelected ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${SEVERITY_DOT[alert.severity]}`}
                        />
                        <span className="text-sm font-medium text-white">
                          {alert.title}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${SEVERITY_TEXT[alert.severity]}`}
                        >
                          {alert.severity}
                        </span>
                      </div>
                      <p className="truncate pl-4 font-mono text-xs text-slate-400">
                        {alert.source} → {alert.target}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${STATUS_PILL[alert.status]}`}
                      >
                        {alert.status}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {alert.time}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Plain-English Alert Inspector */}
        <aside className="rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-6 backdrop-blur-xl lg:col-span-5">
          {selected ? (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-400">
                    {selected.id} · {selected.time}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">
                    {selected.title}
                  </h2>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_PILL[selected.status]}`}
                >
                  {selected.status}
                </span>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  What Happened
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {selected.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/[0.08] bg-black/30 p-3.5 text-xs">
                <div>
                  <p className="text-slate-400">Source</p>
                  <p className="mt-0.5 font-mono text-slate-200">
                    {selected.source}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Target</p>
                  <p className="mt-0.5 font-mono text-slate-200">
                    {selected.target}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Protocol</p>
                  <p className="mt-0.5 font-mono text-slate-200">
                    {selected.protocol}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Flagged By</p>
                  <p className="mt-0.5 font-mono text-white">
                    {selected.detector}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  Recommended Action
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {selected.recommendation}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  disabled={selected.status === "Investigating"}
                  onClick={() => updateAlertStatus(selected.id, "Investigating")}
                  className="rounded-lg border border-amber-500/30 bg-amber-500/15 px-3.5 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Mark Investigating
                </button>
                <button
                  type="button"
                  disabled={selected.status === "Resolved"}
                  onClick={() => updateAlertStatus(selected.id, "Resolved")}
                  className="rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Mark Resolved
                </button>
                {selected.status !== "Open" && (
                  <button
                    type="button"
                    onClick={() => updateAlertStatus(selected.id, "Open")}
                    className="rounded-lg border border-white/[0.12] bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.1]"
                  >
                    Reopen
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[220px] items-center justify-center text-center text-sm text-slate-400">
              No alert selected. Clear or adjust filters to inspect an alert.
            </div>
          )}
        </aside>
      </div>
    </DashboardShell>
  );
}
