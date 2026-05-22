"use client";

import { ShieldCheck, Users, Bookmark, AlertTriangle } from "lucide-react";

interface StatsData {
  total_verifications?: number;
  saved_candidates?: number;
}

interface EmployerStatsProps {
  stats: StatsData | null;
}

export default function EmployerStats({ stats }: EmployerStatsProps) {
  const cards = [
    { icon: ShieldCheck, label: "Verified Credentials", value: stats?.total_verifications ?? 0, color: "text-green-600", bg: "bg-green-50" },
    { icon: Users, label: "Candidates Reviewed", value: stats?.total_verifications ?? 0, color: "text-blue-600", bg: "bg-blue-50" },
    { icon: Bookmark, label: "Saved Profiles", value: stats?.saved_candidates ?? 0, color: "text-[#135E59]", bg: "bg-[#135E59]/10" },
    { icon: AlertTriangle, label: "Fraud Alerts", value: 0, color: "text-amber-600", bg: "bg-amber-50" },
  ];
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className={`flex size-10 items-center justify-center rounded-lg ${card.bg}`}>
            <card.icon className={`size-5 ${card.color}`} />
          </div>
          <p className="mt-3 text-2xl font-bold text-[#151515]">{card.value}</p>
          <p className="text-xs text-[#4B4A45]">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
