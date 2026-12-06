import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { ThreeBackdrop } from "@/components/ThreeBackdrop";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Quick start guide, hybrid Rules + AI detection modes, supported PCAP/CSV formats, alert triage workflow, and built-in signature rules for NIDS.",
  alternates: {
    canonical: "/docs",
  },
};

const DOC_SECTIONS = [
  {
    id: "quick-start",
    tag: "01 · Getting Started",
    title: "Quick Start Guide",
    summary:
      "Launch the console to watch replayed traffic in real time, triage open alerts, or upload a saved network capture.",
    points: [
      "Open Overview (/dashboard) to check network health, packet volume, and top source IPs.",
      "Switch to Alerts (/dashboard/alerts) to filter threats by severity or status and read plain-English summaries.",
      "Use PCAP Analyzer (/dashboard/analyze) to scan offline .pcap, .pcapng, or .csv captures.",
    ],
  },
  {
    id: "detection-engine",
    tag: "02 · Detection Modes",
    title: "Hybrid Rules + AI Engine",
    summary:
      "NIDS runs deterministic signature checks alongside an anomaly scoring model so both known attacks and unusual behavior are caught.",
    points: [
      "Rules + AI (Recommended): Combines fast threshold matching with behavioral scoring.",
      "Rules Only: Zero false-positive ambiguity—flags strictly on configured rule thresholds.",
      "AI Only: Evaluates packet rates, port entropy, and byte ratios against the confidence slider (50%–99%).",
    ],
  },
  {
    id: "pcap-formats",
    tag: "03 · Offline Scans",
    title: "Supported PCAP & CSV Formats",
    summary:
      "Upload raw packet captures or pre-extracted flow logs up to 100 MB per scan.",
    points: [
      ".pcap / .pcapng — Standard Wireshark, tcpdump, or CICIDS2017 packet captures.",
      ".csv — Tabular flow exports containing source/destination IPs, ports, protocol, packet count, and duration.",
      "Export filtered alert tables anytime as CSV from the Alerts page for reporting.",
    ],
  },
  {
    id: "alert-triage",
    tag: "04 · Incident Workflow",
    title: "Alert Triage Workflow",
    summary:
      "Every alert moves through three simple states so your team always knows what still needs attention.",
    points: [
      "Open — Newly flagged flow requiring review.",
      "Investigating — Analyst is verifying whether the source host or traffic pattern is authorized.",
      "Resolved — Confirmed benign, mitigated at the firewall, or closed after remediation.",
    ],
  },
  {
    id: "signature-rules",
    tag: "05 · Built-In Rules",
    title: "Default Signature Rules",
    summary:
      "Rules can be toggled individually on the Engine page (/dashboard/engine).",
    points: [
      "R-301 (Critical): SYN Flood Threshold — >250 half-open TCP SYN packets from one IP in 5s.",
      "R-204 (High): Rapid Port Sweep — One host probing >50 distinct destination ports in 10s.",
      "R-108 (Medium): SSH Brute-Force Guard — 15+ failed authentication connections on port 22 in 60s.",
      "R-412 (Low): Long DNS Payload — DNS queries exceeding 120 bytes (possible tunneling).",
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#070b14] text-slate-200">
      <ThreeBackdrop opacity={0.3} speed={0.35} />

      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070b14]/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span className="h-4 w-px bg-white/[0.1]" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-white" aria-hidden="true" />
              <span className="text-sm font-semibold text-white">
                NIDS Documentation
              </span>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            <span>Open Console</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-4 rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-5 backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Contents
              </p>
              <nav aria-label="Documentation sections" className="space-y-2 text-sm">
                {DOC_SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Documentation Content */}
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-2 pb-2">
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                Documentation
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                Everything you need to run live monitoring, scan offline PCAP
                files, and tune the hybrid detection engine.
              </p>
            </div>

            {DOC_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-6 backdrop-blur-xl"
              >
                <p className="font-mono text-xs text-slate-400">{sec.tag}</p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  {sec.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {sec.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-sm text-slate-300">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
