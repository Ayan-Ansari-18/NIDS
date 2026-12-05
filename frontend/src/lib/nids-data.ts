export type Severity = "Critical" | "High" | "Medium" | "Low";
export type AlertStatus = "Open" | "Investigating" | "Resolved";
export type DetectionMode = "Hybrid" | "Rules" | "AI";

export interface AlertItem {
  id: string;
  severity: Severity;
  title: string;
  source: string;
  target: string;
  protocol: string;
  detector: string;
  confidence: number;
  time: string;
  status: AlertStatus;
  summary: string;
  recommendation: string;
}

export interface EngineRule {
  id: string;
  name: string;
  description: string;
  severity: Severity;
  enabled: boolean;
  hits: number;
}

export interface ScanJob {
  id: string;
  filename: string;
  sizeLabel: string;
  scannedAt: string;
  packets: number;
  threats: number;
  status: "Completed" | "Clean";
  topFinding: string;
}

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: "ALT-9042",
    severity: "Critical",
    title: "DoS / SYN Flood",
    source: "185.220.101.4:54192",
    target: "10.0.4.18:443",
    protocol: "TCP",
    detector: "AI Model · 99%",
    confidence: 99,
    time: "14:22:09",
    status: "Open",
    summary:
      "One external address sent over 1,400 connection requests in 5 seconds without completing the handshake, trying to overload the web server.",
    recommendation:
      "Rate-limit or temporarily block 185.220.101.4 at the edge firewall.",
  },
  {
    id: "ALT-9041",
    severity: "High",
    title: "Port Scan",
    source: "192.168.10.77:60311",
    target: "10.0.4.18:1-1024",
    protocol: "TCP",
    detector: "Rule R-204",
    confidence: 94,
    time: "14:21:54",
    status: "Open",
    summary:
      "An internal host probed more than 400 ports in under 10 seconds to discover which services are open.",
    recommendation:
      "Verify whether 192.168.10.77 is running an authorized scan; otherwise isolate the device.",
  },
  {
    id: "ALT-9040",
    severity: "Medium",
    title: "SSH Brute Force",
    source: "45.155.205.91:41908",
    target: "10.0.4.12:22",
    protocol: "TCP",
    detector: "Rule R-108",
    confidence: 89,
    time: "14:21:31",
    status: "Investigating",
    summary:
      "Repeated failed SSH login attempts (38 tries in 1 minute) targeting the bastion server.",
    recommendation:
      "Confirm password login is disabled and enforce SSH key-only access.",
  },
  {
    id: "ALT-9039",
    severity: "Low",
    title: "Unusual DNS Query",
    source: "10.0.4.33:58210",
    target: "8.8.8.8:53",
    protocol: "UDP",
    detector: "AI Model · 74%",
    confidence: 74,
    time: "14:20:47",
    status: "Open",
    summary:
      "A workstation sent abnormally long DNS queries that can sometimes indicate data tunneling.",
    recommendation:
      "Check recent browser or background app activity on 10.0.4.33.",
  },
  {
    id: "ALT-9038",
    severity: "High",
    title: "Suspicious Outbound Transfer",
    source: "10.0.4.19:51004",
    target: "91.214.124.88:8443",
    protocol: "TCP",
    detector: "AI Model · 91%",
    confidence: 91,
    time: "14:18:12",
    status: "Resolved",
    summary:
      "Large encrypted upload to an unfamiliar external IP outside normal business hours.",
    recommendation:
      "Confirmed as scheduled off-site backup and marked resolved.",
  },
];

export const TRAFFIC_BARS = [
  { label: "14:11", normal: 68, suspicious: 4 },
  { label: "14:12", normal: 74, suspicious: 6 },
  { label: "14:13", normal: 62, suspicious: 3 },
  { label: "14:14", normal: 80, suspicious: 9 },
  { label: "14:15", normal: 71, suspicious: 5 },
  { label: "14:16", normal: 85, suspicious: 14 },
  { label: "14:17", normal: 78, suspicious: 8 },
  { label: "14:18", normal: 90, suspicious: 18 },
  { label: "14:19", normal: 76, suspicious: 7 },
  { label: "14:20", normal: 82, suspicious: 11 },
  { label: "14:21", normal: 88, suspicious: 22 },
  { label: "14:22", normal: 94, suspicious: 28 },
];

export const TOP_TALKERS = [
  { ip: "185.220.101.4", flows: "1,482", tag: "SYN Flood", dot: "bg-rose-400" },
  { ip: "192.168.10.77", flows: "614", tag: "Port Scan", dot: "bg-amber-400" },
  { ip: "45.155.205.91", flows: "290", tag: "SSH Brute", dot: "bg-sky-400" },
  { ip: "10.0.4.33", flows: "118", tag: "DNS Anomaly", dot: "bg-emerald-400" },
];

export const INITIAL_RULES: EngineRule[] = [
  {
    id: "R-301",
    name: "SYN Flood Threshold",
    description: "Flags >250 half-open TCP SYN packets from a single IP within 5 seconds.",
    severity: "Critical",
    enabled: true,
    hits: 14,
  },
  {
    id: "R-204",
    name: "Rapid Port Sweep",
    description: "Detects one host probing >50 distinct destination ports in 10 seconds.",
    severity: "High",
    enabled: true,
    hits: 9,
  },
  {
    id: "R-108",
    name: "SSH Brute-Force Guard",
    description: "Triggers after 15 failed authentication connections on port 22 in 60 seconds.",
    severity: "Medium",
    enabled: true,
    hits: 23,
  },
  {
    id: "R-412",
    name: "Long DNS Payload",
    description: "Alerts on DNS queries exceeding 120 bytes that may indicate tunneling.",
    severity: "Low",
    enabled: false,
    hits: 4,
  },
];

export const INITIAL_SCANS: ScanJob[] = [
  {
    id: "JOB-204",
    filename: "cicids2017_friday_sample.pcap",
    sizeLabel: "18.4 MB",
    scannedAt: "Today, 14:10",
    packets: 48210,
    threats: 12,
    status: "Completed",
    topFinding: "DoS / SYN Flood burst targeting 10.0.4.18:443",
  },
  {
    id: "JOB-203",
    filename: "office_baseline_capture.csv",
    sizeLabel: "4.2 MB",
    scannedAt: "Today, 11:45",
    packets: 15900,
    threats: 0,
    status: "Clean",
    topFinding: "No malicious signatures or anomalous flows found.",
  },
];

export const SEVERITY_DOT: Record<Severity, string> = {
  Critical: "bg-rose-400",
  High: "bg-amber-400",
  Medium: "bg-sky-400",
  Low: "bg-emerald-400",
};

export const SEVERITY_TEXT: Record<Severity, string> = {
  Critical: "text-rose-300",
  High: "text-amber-300",
  Medium: "text-sky-300",
  Low: "text-emerald-300",
};

export const STATUS_PILL: Record<AlertStatus, string> = {
  Open: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  Investigating: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Resolved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};
