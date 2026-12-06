"use client";

import { useState } from "react";
import { CheckCircle2, FileUp, ShieldAlert } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { useNids } from "@/components/NidsProvider";
import { type ScanJob } from "@/lib/nids-data";

const ALLOWED_EXT = [".pcap", ".pcapng", ".csv"];
const MAX_BYTES = 100 * 1024 * 1024;

export default function AnalyzePage() {
  const { scans, addScan } = useNids();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  function handleFilePick(file: File | null) {
    setError(null);
    if (!file) return;
    const lower = file.name.toLowerCase();
    const valid = ALLOWED_EXT.some((ext) => lower.endsWith(ext));
    if (!valid) {
      setSelectedFile(null);
      setError("Unsupported file type. Please upload a .pcap, .pcapng, or .csv capture.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setSelectedFile(null);
      setError("File exceeds the 100 MB limit. Please upload a smaller capture.");
      return;
    }
    setSelectedFile(file);
  }

  function runScan(filename: string, sizeBytes: number) {
    setScanning(true);
    setError(null);
    setTimeout(() => {
      const threats = filename.toLowerCase().includes("clean") ? 0 : 4;
      const newJob: ScanJob = {
        id: `JOB-${205 + scans.length}`,
        filename,
        sizeLabel: `${Math.max(0.1, sizeBytes / (1024 * 1024)).toFixed(1)} MB`,
        scannedAt: "Just now",
        packets: Math.floor(Math.max(1200, sizeBytes / 120)),
        threats,
        status: threats > 0 ? "Completed" : "Clean",
        topFinding:
          threats > 0
            ? "Detected 3 port-sweep bursts and 1 anomalous DNS flow."
            : "No malicious signatures or anomalous flows found.",
      };
      addScan(newJob);
      setSelectedFile(null);
      setScanning(false);
    }, 650);
  }

  return (
    <DashboardShell
      title="PCAP & CSV Analyzer"
      subtitle="Upload offline packet captures or flow logs to scan for hidden threats."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload Panel */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#090d16]/70 p-6 backdrop-blur-xl lg:col-span-5">
          <h2 className="text-sm font-semibold text-white">Upload Capture</h2>
          <p className="mt-1 text-xs text-slate-400">
            Supports <span className="font-mono text-slate-300">.pcap</span>,{" "}
            <span className="font-mono text-slate-300">.pcapng</span>, and{" "}
            <span className="font-mono text-slate-300">.csv</span> flow files.
          </p>

          <label
            htmlFor="capture-upload"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFilePick(e.dataTransfer.files?.[0] ?? null);
            }}
            className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.16] bg-black/25 px-6 py-10 text-center transition hover:border-white/30 hover:bg-white/[0.03]"
          >
            <FileUp className="h-6 w-6 text-slate-300" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-white">
              {selectedFile ? selectedFile.name : "Drop capture file or click to browse"}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {selectedFile
                ? `${(selectedFile.size / 1024).toFixed(1)} KB ready to scan`
                : "Max 100 MB per offline scan"}
            </p>
            <input
              id="capture-upload"
              type="file"
              accept=".pcap,.pcapng,.csv"
              className="sr-only"
              onChange={(e) => {
                handleFilePick(e.target.files?.[0] ?? null);
                e.currentTarget.value = "";
              }}
            />
          </label>

          {error ? (
            <p className="mt-3 text-xs text-rose-300" role="alert">
              {error}
            </p>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={!selectedFile || scanning}
              onClick={() =>
                selectedFile && runScan(selectedFile.name, selectedFile.size)
              }
              className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {scanning ? "Scanning..." : "Run Threat Scan"}
            </button>
            <button
              type="button"
              disabled={scanning}
              onClick={() => runScan("sample_demo_attack.pcap", 6_400_000)}
              className="rounded-lg border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/[0.1] disabled:opacity-40"
            >
              Try Sample Capture
            </button>
          </div>
        </section>

        {/* Scan History */}
        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090d16]/70 backdrop-blur-xl lg:col-span-7">
          <div className="border-b border-white/[0.08] px-5 py-4">
            <h2 className="text-sm font-semibold text-white">Scan History</h2>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {scans.map((job) => (
              <div key={job.id} className="space-y-2 px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {job.threats > 0 ? (
                      <ShieldAlert
                        className="h-4 w-4 text-rose-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-mono text-xs font-medium text-white">
                      {job.filename}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    {job.scannedAt} · {job.sizeLabel}
                  </span>
                </div>

                <p className="text-xs text-slate-300">{job.topFinding}</p>

                <div className="flex items-center gap-4 font-mono text-[11px] text-slate-400">
                  <span>{job.id}</span>
                  <span>{job.packets.toLocaleString()} packets</span>
                  <span
                    className={
                      job.threats > 0 ? "text-rose-300" : "text-emerald-300"
                    }
                  >
                    {job.threats} threats found
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
