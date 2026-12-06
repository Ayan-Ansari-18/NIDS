"use client";

import { createContext, useContext, useState } from "react";
import {
  type AlertItem,
  type AlertStatus,
  type DetectionMode,
  type EngineRule,
  INITIAL_ALERTS,
  INITIAL_RULES,
  INITIAL_SCANS,
  type ScanJob,
} from "@/lib/nids-data";

interface NidsContextValue {
  alerts: AlertItem[];
  updateAlertStatus: (id: string, status: AlertStatus) => void;
  mode: DetectionMode;
  setMode: (mode: DetectionMode) => void;
  scans: ScanJob[];
  addScan: (job: ScanJob) => void;
  rules: EngineRule[];
  toggleRule: (id: string) => void;
  threshold: number;
  setThreshold: (value: number) => void;
}

const NidsContext = createContext<NidsContextValue | null>(null);

export function NidsProvider({ children }: { children: React.ReactNode }) {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [mode, setMode] = useState<DetectionMode>("Hybrid");
  const [scans, setScans] = useState<ScanJob[]>(INITIAL_SCANS);
  const [rules, setRules] = useState<EngineRule[]>(INITIAL_RULES);
  const [threshold, setThreshold] = useState<number>(80);

  function updateAlertStatus(id: string, status: AlertStatus) {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  }

  function addScan(job: ScanJob) {
    setScans((prev) => [job, ...prev]);
  }

  function toggleRule(id: string) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  }

  return (
    <NidsContext.Provider
      value={{
        alerts,
        updateAlertStatus,
        mode,
        setMode,
        scans,
        addScan,
        rules,
        toggleRule,
        threshold,
        setThreshold,
      }}
    >
      {children}
    </NidsContext.Provider>
  );
}

export function useNids() {
  const ctx = useContext(NidsContext);
  if (!ctx) throw new Error("useNids must be used inside NidsProvider");
  return ctx;
}
