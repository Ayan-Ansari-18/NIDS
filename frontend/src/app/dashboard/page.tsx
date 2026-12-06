"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { useNids } from "@/components/NidsProvider";
import {
  SEVERITY_DOT,
  SEVERITY_TEXT,
  TOP_TALKERS,
  TRAFFIC_BARS,
} from "@/lib/nids-data";

export default function DashboardOverviewPage() {
  const { alerts, mode } = useNids();
  const [isLive, setIsLive] = useState(true);
  const [packetsChecked, setPacketsChecked] = useState(12480);

  useEffect(() => {
    if (!isLive) return;
    const timer = setInterval(() => {
      setPacketsChecked((prev) => prev + Math.floor(Math.random() * 45 + 15));
    }, 2500);
    return () => clearInterval(timer);
  }, [isLive]);

  const openAlerts = alerts.filter((a) => a.status !== "Resolved");
  const urgentOpen = alerts.filter(
    (a) =>
      a.status === "Open" &&
      (a.severity === "Critical" || a.severity === "High")
  ).length;
  const modeLabel =
    mode === "Hybrid" ? "Rules + AI" : mode === "Rules" ? "Rules Only" : "AI Only";

  return (
    <DashboardShell
      title="Overview"
      subtitle="Live network health, traffic volume, and active threats at a glance."
      actions={
        <>
          <button
            type="button"
            onClick={() => setIsLive((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/[0.1]"
          >
            {isLive ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <Pause className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                <span>Live Replay</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                <span>Paused</span>
              </>
            )}
          </button>
          <Link
            href="/dashboard/analyze"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            <span>Scan PCAP / CSV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </>
      }
    >
      {/* Unified Hairline KPI Strip */}
      <section
        aria-label="Key security metrics"
        className="grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090d16]/70 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.08]"
      >
        <div className="border-b border-white/[0.08] p-5 lg:border-b-0">
          <p className="text-xs text-slate-400">Network Status</p>
          <div className="mt-2 flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${urgentOpen > 0 ? "bg-amber-400" : "bg-emerald-400"}`}
            />
            <span className="text-xl font-semibold text-white">
              {urgentOpen > 0 ? "Needs Review" : "Protected"}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {urgentOpen > 0
              ? `${urgentOpen} high-priority threat${urgentOpen === 1 ? "" : "s"} open`
              : "No high-priority threats open"}
          </p>
        </div>

        <div className="border-b border-white/[0.08] p-5 lg:border-b-0">
          <p className="text-xs text-slate-400">Packets Checked</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-white">
            {packetsChecked.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {isLive ? "Streaming every 2.5s" : "Stream paused"}
          </p>
        </div>

        <div className="border-b border-white/[0.08] p-5 sm:border-b-0">
          <p className="text-xs text-slate-400">Active Alerts</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-rose-300">
            {openAlerts.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Across TCP & UDP flows
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs text-slate-400">Detection Engine</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-white">
            {modeLabel}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            99.1% clean traffic ratio
          </p>
        </div>
      </section>

      {/* Traffic Activity Chart */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Traffic Activity
            </h2>
            <p className="text-xs text-slate-400">
              Normal vs. suspicious flows over the last 12 minutes
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              Normal
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              Suspicious
            </span>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto pb-1">
          <div className="grid min-w-[460px] grid-cols-12 items-end gap-2 pt-2">
            {TRAFFIC_BARS.map((bar) => (
              <div
                key={bar.label}
                className="group flex flex-col items-center gap-2"
                title={`${bar.label} — ${bar.normal} normal, ${bar.suspicious} suspicious`}
              >
                <div className="flex h-32 w-full max-w-[28px] flex-col justify-end gap-0.5 rounded-md bg-white/[0.03] p-0.5">
                  <div
                    className="w-full rounded-t bg-rose-400/90 transition-all"
                    style={{ height: `${Math.max(4, bar.suspicious)}%` }}
                  />
                  <div
                    className="w-full rounded-b bg-slate-200/80 transition-all group-hover:bg-white"
                    style={{ height: `${bar.normal * 0.7}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Focused Panels: Top Source IPs + Latest Alerts */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090d16]/70 backdrop-blur-xl lg:col-span-5">
          <div className="border-b border-white/[0.08] px-5 py-4">
            <h2 className="text-sm font-semibold text-white">
              Top Source Addresses
            </h2>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {TOP_TALKERS.map((host) => (
              <div
                key={host.ip}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${host.dot}`} />
                  <span className="font-mono text-xs text-slate-200">
                    {host.ip}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400">{host.tag}</span>
                  <span className="font-mono text-white">{host.flows}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090d16]/70 backdrop-blur-xl lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
            <h2 className="text-sm font-semibold text-white">
              Recent Open Alerts
            </h2>
            <Link
              href="/dashboard/alerts"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition hover:text-white"
            >
              <span>Open Triage</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {openAlerts.slice(0, 3).map((alert) => (
              <Link
                key={alert.id}
                href="/dashboard/alerts"
                className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-white/[0.03]"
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
                <span className="shrink-0 font-mono text-xs text-slate-400">
                  {alert.time}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}
