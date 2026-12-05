import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ThreeBackdrop } from "@/components/ThreeBackdrop";
import { HeroPreview } from "@/components/HeroPreview";

const PIPELINE = [
  {
    num: "01",
    title: "Capture or Upload",
    description:
      "Connect a live interface, replay a benchmark dataset, or drop in a .pcap or .csv file.",
  },
  {
    num: "02",
    title: "Rules + AI Inspection",
    description:
      "Every packet flow is checked against known attack signatures and an anomaly model in parallel.",
  },
  {
    num: "03",
    title: "Clear Triage",
    description:
      "Read what happened in plain language, inspect the source and target, and resolve in one click.",
  },
];

const SIGNATURES = [
  {
    code: "SYN_FLOOD",
    severity: "Critical",
    dot: "bg-rose-400",
    title: "DoS & Traffic Floods",
    description:
      "Detects sudden bursts of half-open connections meant to take services offline.",
  },
  {
    code: "PORT_SCAN",
    severity: "High",
    dot: "bg-amber-400",
    title: "Port & Host Sweeps",
    description:
      "Catches rapid probing across port ranges looking for exposed services.",
  },
  {
    code: "SSH_BRUTE",
    severity: "Medium",
    dot: "bg-sky-400",
    title: "Credential Brute Force",
    description:
      "Flags repeated failed login attempts targeting SSH and admin endpoints.",
  },
  {
    code: "DNS_ANOMALY",
    severity: "Low",
    dot: "bg-emerald-400",
    title: "Unusual Outbound Flows",
    description:
      "Surfaces abnormal DNS queries and off-hours data transfers using AI.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#070b14] text-slate-200">
      <ThreeBackdrop opacity={0.55} speed={0.45} />

      {/* Minimal Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#070b14]/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-white" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-tight text-white">
              NIDS
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#workflow" className="transition hover:text-white">
              Workflow
            </a>
            <a href="#coverage" className="transition hover:text-white">
              Coverage
            </a>
            <Link href="/docs" className="transition hover:text-white">
              Docs
            </Link>
          </nav>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            <span>Open Console</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-24 lg:pt-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-200/80">
                Network Intrusion Detection
              </p>

              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                See every threat hiding in your traffic.
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-slate-300">
                Hybrid rule and AI detection that turns raw packet captures into
                clear, actionable alerts anyone on your team can understand.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  <span>Open Live Console</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#workflow"
                  className="text-sm font-medium text-slate-300 transition hover:text-white"
                >
                  How it works
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroPreview />
            </div>
          </div>
        </section>

        {/* Workflow Strip — Hairline editorial layout, no boxy cards */}
        <section
          id="workflow"
          className="border-y border-white/[0.08] bg-[#070b14]/40 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/[0.08]">
              {PIPELINE.map((item, idx) => (
                <div
                  key={item.num}
                  className={`space-y-2.5 ${
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                        ? "md:px-8"
                        : "md:pl-8"
                  }`}
                >
                  <span className="font-mono text-xs text-slate-500">
                    {item.num}
                  </span>
                  <h2 className="text-base font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Threat Coverage — Clean 2x2 hairline grid */}
        <section id="coverage" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Coverage
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Built to catch real-world attacks
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              <span>Inspect live alerts</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md md:grid-cols-2">
            {SIGNATURES.map((sig, i) => (
              <div
                key={sig.code}
                className={`space-y-2 p-6 ${
                  i % 2 === 0 ? "md:border-r md:border-white/[0.08]" : ""
                } ${i < 2 ? "border-b border-white/[0.08]" : i === 2 ? "border-b border-white/[0.08] md:border-b-0" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">
                    {sig.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <span className={`h-1.5 w-1.5 rounded-full ${sig.dot}`} />
                    {sig.severity}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">
                  {sig.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {sig.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Professional Footer with Documentation */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#070b14]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Summary */}
            <div className="space-y-4 lg:col-span-5">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-white" aria-hidden="true" />
                <span className="text-sm font-semibold tracking-tight text-white">
                  NIDS
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                Network Intrusion Detection System combining threshold rules,
                AI anomaly scoring, and offline PCAP/CSV inspection in a single
                analyst console.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Hybrid Engine · Rules + AI</span>
              </div>
            </div>

            {/* Platform */}
            <div className="space-y-3 lg:col-span-2">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Console
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/dashboard" className="transition hover:text-white">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard/alerts"
                    className="transition hover:text-white"
                  >
                    Alerts & Triage
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard/analyze"
                    className="transition hover:text-white"
                  >
                    PCAP Analyzer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard/engine"
                    className="transition hover:text-white"
                  >
                    Detection Engine
                  </Link>
                </li>
              </ul>
            </div>

            {/* Documentation */}
            <div className="space-y-3 lg:col-span-3">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Documentation
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/docs#quick-start"
                    className="transition hover:text-white"
                  >
                    Quick Start Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/docs#detection-engine"
                    className="transition hover:text-white"
                  >
                    Hybrid Rules + AI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/docs#pcap-formats"
                    className="transition hover:text-white"
                  >
                    PCAP & CSV Formats
                  </Link>
                </li>
                <li>
                  <Link
                    href="/docs#alert-triage"
                    className="transition hover:text-white"
                  >
                    Alert Triage Workflow
                  </Link>
                </li>
              </ul>
            </div>

            {/* Reference */}
            <div className="space-y-3 lg:col-span-2">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Reference
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/docs#signature-rules"
                    className="transition hover:text-white"
                  >
                    Signature Rules
                  </Link>
                </li>
                <li>
                  <a href="#workflow" className="transition hover:text-white">
                    Pipeline
                  </a>
                </li>
                <li>
                  <a href="#coverage" className="transition hover:text-white">
                    Attack Coverage
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 NIDS · Network Intrusion Detection System</p>
            <div className="flex items-center gap-6">
              <Link href="/docs" className="transition hover:text-white">
                Documentation
              </Link>
              <Link
                href="/dashboard"
                className="font-medium text-white transition hover:underline"
              >
                Open Console
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
