"use client";

import { Clock, Building2, Files, ShieldCheck } from "lucide-react";
import StatCard from "@/src/components/dashboard/StatCard";

export default function AdminDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">
        Admin Overview
      </h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Manage issuers and platform health.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Pending Issuers" value="8" icon={Clock} />
        <StatCard label="Active Institutions" value="24" icon={Building2} />
        <StatCard label="Total Credentials" value="6,840" icon={Files} />
        <StatCard label="Platform Health" value="99.9%" icon={ShieldCheck} />
      </div>
    </div>
  );
}
