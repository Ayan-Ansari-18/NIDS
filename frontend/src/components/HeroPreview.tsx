"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const PREVIEW_FLOWS = [
  {
    id: "ALT-9042",
    code: "SYN_FLOOD",
    severity: "Critical",
    dotClass: "bg-rose-400",
    textClass: "text-rose-300",
    title: "DoS / SYN Flood",
    route: "185.220.101.4 → 10.0.4.18:443",
    engine: "AI · 99%",
    explanation:
      "1,400+ incomplete connection requests in 5 seconds trying to exhaust server capacity.",
  },
  {
    id: "ALT-9041",
    code: "PORT_SCAN",
    severity: "High",
    dotClass: "bg-amber-400",
    textClass: "text-amber-300",
    title: "Port Scan",
    route: "192.168.10.77 → Ports 1–1024",
    engine: "Rule R-204",
    explanation:
      "Internal host probed 400+ ports in under 10 seconds mapping open services.",
  },
  {
    id: "ALT-9040",
    code: "SSH_BRUTE",
    severity: "Medium",
    dotClass: "bg-sky-400",
    textClass: "text-sky-300",
    title: "SSH Brute Force",
    route: "45.155.205.91 → 10.0.4.12:22",
    engine: "Rule R-108",
    explanation:
      "38 failed login attempts against the bastion host within one minute.",
  },
];

export function HeroPreview() {
  const [selected, setSelected] = useState(PREVIEW_FLOWS[0].id);
  const active =
    PREVIEW_FLOWS.find((f) => f.id === selected) ?? PREVIEW_FLOWS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#090d16]/75 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      {/* Console Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-slate-300">
            nids-engine · live stream
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          12,480 packets · 3 flagged
        </span>
      </div>

      {/* Clickable Flow Rows */}
      <div className="divide-y divide-white/[0.06]">
        {PREVIEW_FLOWS.map((flow) => {
          const isActive = flow.id === active.id;
          return (
            <button
              key={flow.id}
              type="button"
              onClick={() => setSelected(flow.id)}
              className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition ${
                isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
              }`}
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${flow.dotClass}`} />
                  <span className="text-sm font-medium text-white">
                    {flow.title}
                  </span>
                  <span className={`font-mono text-[11px] ${flow.textClass}`}>
                    {flow.severity}
                  </span>
                </div>
                <p className="truncate pl-4 font-mono text-xs text-slate-400">
                  {flow.route}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-slate-300">
                {flow.engine}
              </span>
            </button>
          );
        })}
      </div>

      {/* Plain-English Detail Strip */}
      <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] bg-black/30 px-5 py-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            {active.code} · Plain-English Summary
          </p>
          <p className="text-xs leading-relaxed text-slate-200">
            {active.explanation}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/[0.12] bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/[0.12]"
        >
          <span>Triage</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
