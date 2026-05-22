"use client";

import { usePathname } from "next/navigation";
import { Search, Bell, Menu } from "lucide-react";

const pageTitles: Record<string, string> = {
  "": "Overview",
  identity: "Identity Wallet",
  credentials: "Credentials",
  share: "Share Center",
  history: "Verification History",
  overview: "Overview",
  wallet: "Identity Wallet",
  onboarding: "Institution Onboarding",
  issued: "Issued Credentials",
  revoked: "Revoked Credentials",
  analytics: "Analytics",
  verify: "Verify Credentials",
  candidates: "Saved Candidates",
  logs: "Verification Logs",
  pending: "Pending Issuers",
  approved: "Approved Issuers",
  reports: "Reports",
  settings: "Settings",
  issue: "Issue Certificate",
  audit: "Audit Trail",
};

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const pageKey = segments[2] || "";
  const title = pageTitles[pageKey] || "Overview";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#151515]/10 bg-[#F7F5F0]/90 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-1.5 text-[#62605A] transition-colors hover:bg-[#EDEAE2] lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <h1 className="text-lg font-semibold text-[#151515]">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 text-[#62605A] transition-colors hover:bg-[#EDEAE2] hover:text-[#151515]">
          <Search className="size-4" />
        </button>
        <button className="rounded-lg p-2 text-[#62605A] transition-colors hover:bg-[#EDEAE2] hover:text-[#151515]">
          <Bell className="size-4" />
        </button>
        <div className="flex size-8 items-center justify-center rounded-full bg-[#EFECE3] text-sm font-medium text-[#151515]">
          G
        </div>
      </div>
    </header>
  );
}
