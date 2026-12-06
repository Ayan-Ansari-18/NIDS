"use client";

import { createContext, useContext, useState } from "react";
import {
  type AlertItem,
  type AlertStatus,
  type DetectionMode,
  INITIAL_ALERTS,
} from "@/lib/nids-data";

interface NidsContextValue {
  alerts: AlertItem[];
  updateAlertStatus: (id: string, status: AlertStatus) => void;
  mode: DetectionMode;
  setMode: (mode: DetectionMode) => void;
}

const NidsContext = createContext<NidsContextValue | null>(null);

export function NidsProvider({ children }: { children: React.ReactNode }) {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [mode, setMode] = useState<DetectionMode>("Hybrid");

  function updateAlertStatus(id: string, status: AlertStatus) {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  }

  return (
    <NidsContext.Provider value={{ alerts, updateAlertStatus, mode, setMode }}>
      {children}
    </NidsContext.Provider>
  );
}

export function useNids() {
  const ctx = useContext(NidsContext);
  if (!ctx) throw new Error("useNids must be used inside NidsProvider");
  return ctx;
}
