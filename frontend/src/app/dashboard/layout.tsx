import type { Metadata } from "next";
import { NidsProvider } from "@/components/NidsProvider";

export const metadata: Metadata = {
  title: "SOC Console",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <NidsProvider>{children}</NidsProvider>;
}
