"use client";

import { usePathname } from "next/navigation";
import DashboardShell from "@/src/components/dashboard/DashboardShell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const role = segments[1] || "student";

  return <DashboardShell role={role}>{children}</DashboardShell>;
}
