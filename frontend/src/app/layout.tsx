import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@designcodeio/threeui/style.css";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DEFAULT_TITLE = "NIDS — Network Intrusion Detection System";
const DEFAULT_DESCRIPTION =
  "SOC-style web platform for real-time and replayed network traffic monitoring, hybrid signature/ML intrusion detection, and offline PCAP/CSV analysis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | NIDS",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "NIDS",
    "Network Intrusion Detection System",
    "SOC Dashboard",
    "PCAP Analyzer",
    "Cybersecurity",
    "Hybrid Intrusion Detection",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "NIDS",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#070b14] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
