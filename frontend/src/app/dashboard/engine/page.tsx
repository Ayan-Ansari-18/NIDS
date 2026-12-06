"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { useNids } from "@/components/NidsProvider";
import {
  type DetectionMode,
  type EngineRule,
  INITIAL_RULES,
  SEVERITY_DOT,
  SEVERITY_TEXT,
} from "@/lib/nids-data";

const MODES: { id: DetectionMode; label: string; desc: string }[] = [
  {
    id: "Hybrid",
    label: "Rules + AI",
    desc: "Runs signature thresholds and ML anomaly detection together.",
  },
  {
    id: "Rules",
    label: "Rules Only",
    desc: "Fast deterministic matching against known attack signatures.",
  },
  {
    id: "AI",
    label: "AI Only",
    desc: "Scores unusual flow behavior without static threshold rules.",
  },
];

export default function EnginePage() {
  const { mode, setMode } = useNids();
  const [threshold, setThreshold] = useState(80);
  const [rules, setRules] = useState<EngineRule[]>(INITIAL_RULES);

  function toggleRule(id: string) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  }

  return (
    <DashboardShell
      title="Detection Engine"
      subtitle="Configure Rules + AI mode, sensitivity threshold, and active signature rules."
    >
      {/* Mode & Threshold Strip */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-6 backdrop-blur-xl lg:col-span-7">
          <h2 className="text-sm font-semibold text-white">Detection Mode</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-white/40 bg-white/[0.08]"
                      : "border-white/[0.08] bg-black/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{m.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {m.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-6 backdrop-blur-xl lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                AI Confidence Threshold
              </h2>
              <span className="font-mono text-sm font-semibold text-white">
                {threshold}%
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Only raise an AI alert when confidence meets or exceeds this level.
            </p>
            <input
              aria-label="AI confidence threshold"
              type="range"
              min={50}
              max={99}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="mt-5 w-full accent-white"
            />
          </div>

          <div className="mt-6 grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] pt-4 text-center">
            <div>
              <p className="text-[11px] text-slate-400">Precision</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                97.4%
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Recall</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                95.8%
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">F1 Score</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                96.6%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Rules Table */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090d16]/70 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <h2 className="text-sm font-semibold text-white">Signature Rules</h2>
          <span className="font-mono text-xs text-slate-400">
            {rules.filter((r) => r.enabled).length} of {rules.length} active
          </span>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${SEVERITY_DOT[rule.severity]}`}
                  />
                  <span className="font-mono text-xs text-slate-400">
                    {rule.id}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {rule.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${SEVERITY_TEXT[rule.severity]}`}
                  >
                    {rule.severity}
                  </span>
                </div>
                <p className="pl-4 text-xs text-slate-400">
                  {rule.description}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-slate-400">
                  {rule.hits} hits
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={rule.enabled}
                  aria-label={`Toggle ${rule.name}`}
                  onClick={() => toggleRule(rule.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition ${
                    rule.enabled
                      ? "border-white/20 bg-white"
                      : "border-white/[0.12] bg-white/[0.08]"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full transition ${
                      rule.enabled
                        ? "translate-x-6 bg-slate-950"
                        : "translate-x-1 bg-slate-400"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
