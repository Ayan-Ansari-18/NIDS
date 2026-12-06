import { NidsProvider } from "@/components/NidsProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <NidsProvider>{children}</NidsProvider>;
}
