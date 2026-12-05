# NIDS — Network Intrusion Detection System

A modern, easy-to-understand Security Operations Center (SOC) web platform for monitoring network traffic, triaging alerts in plain language, scanning offline `.pcap` / `.csv` captures, and configuring a hybrid Rules + AI detection engine.

## Features & Routes

| Route | Purpose | Key Capabilities |
| :--- | :--- | :--- |
| `/` | **Landing Page** | Interactive live security snapshot, 3-step workflow, attack coverage (`SYN_FLOOD`, `PORT_SCAN`, `SSH_BRUTE`, `DNS_ANOMALY`), and documentation links |
| `/dashboard` | **Overview** | Live Replay / Pause toggle, KPI strip, 12-minute Normal vs. Suspicious traffic chart, top source IPs, and recent open alerts |
| `/dashboard/alerts` | **Alerts & Triage** | Filter by status/severity, search by IP or attack, plain-English **Alert Inspector** (`What Happened` + `Recommended Action`), status updates, and CSV export |
| `/dashboard/analyze` | **PCAP & CSV Analyzer** | Drag-and-drop upload with `.pcap`, `.pcapng`, and `.csv` validation, sample capture scan, and scan history |
| `/dashboard/engine` | **Detection Engine** | Switch between `Rules + AI`, `Rules Only`, and `AI Only`, tune AI confidence threshold (`50%–99%`), view Precision/Recall/F1, and toggle signature rules |
| `/docs` | **Documentation** | Sticky table of contents covering Quick Start, Hybrid Engine, PCAP/CSV formats, Alert Triage, and Signature Rules |

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + dark glassmorphic surfaces
- **3D Backdrop:** ThreeUI (`@designcodeio/threeui` `FlowField`) + Three.js with `prefers-reduced-motion` support
- **Icons:** `lucide-react`

## Project Structure

```text
NIDS/
├── .gitignore
├── README.md
├── scripts/
│   └── sync-github.ps1              # Auto-sync script for scheduled GitHub pushes
└── frontend/
    ├── package.json
    └── src/
        ├── app/
        │   ├── layout.tsx           # Root layout + ThreeUI stylesheet
        │   ├── page.tsx             # Landing page + footer
        │   ├── docs/page.tsx        # Documentation page
        │   └── dashboard/
        │       ├── page.tsx         # Overview dashboard
        │       ├── alerts/page.tsx  # Alert triage + CSV export
        │       ├── analyze/page.tsx # Offline PCAP/CSV analyzer
        │       └── engine/page.tsx  # Detection mode & signature rules
        ├── components/
        │   ├── DashboardShell.tsx   # Shared top nav & 4-tab console shell
        │   ├── HeroPreview.tsx      # Interactive landing-page console preview
        │   └── ThreeBackdrop.tsx    # SSR-safe dynamic ThreeUI FlowField
        └── lib/
            └── nids-data.ts         # Shared types and sample SOC datasets
```

## Getting Started

1. **Install dependencies**

   ```bash
   cd frontend
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) for the landing page or [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the SOC console.

3. **Build & lint checks**

   ```bash
   npm run build
   npm run lint
   ```

## Current Scope

- The frontend routes, traffic replay, alert triage, offline capture scanner, and engine controls currently run on client-side state and simulated replay data, ready to be connected to a FastAPI / WebSocket / ML backend.
