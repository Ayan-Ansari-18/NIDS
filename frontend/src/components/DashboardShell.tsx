"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ThreeBackdrop } from "@/components/ThreeBackdrop";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/alerts", label: "Alerts" },
  { href: "/dashboard/analyze", label: "PCAP Analyzer" },
  { href: "/dashboard/engine", label: "Engine" },
];

export function DashboardShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="relative flex min-h-screen flex-col bg-[#070b14] text-slate-200">
      <ThreeBackdrop opacity={0.35} speed={0.35} />

      {/* Top Glass Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070b14]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span className="h-4 w-px bg-white/[0.1]" aria-hidden="true" />
            <Link href="/dashboard" className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-white" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-tight text-white">
                NIDS
              </span>
            </Link>
          </div>

          {/* Dedicated Feature Tabs */}
          <nav
            aria-label="Dashboard sections"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-white text-slate-950"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 space-y-8 px-6 py-8">
        {/* Page Title Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            <p className="text-sm text-slate-400">{subtitle}</p>
          </div>
          {actions ? <div className="flex items-center gap-2.5">{actions}</div> : null}
        </div>

        {children}
      </main>
    </div>
  );
}
