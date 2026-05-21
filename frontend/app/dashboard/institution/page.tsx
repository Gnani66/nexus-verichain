import { Files, ShieldCheck, ShieldAlert, BarChart3 } from "lucide-react";
import StatCard from "@/src/components/dashboard/StatCard";

export default function InstitutionDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">
        Institution Overview
      </h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Issue and manage blockchain credentials.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Issued Credentials" value="1,420" icon={Files} />
        <StatCard label="Active Credentials" value="1,380" icon={ShieldCheck} change="97%" />
        <StatCard label="Revoked" value="40" icon={ShieldAlert} />
        <StatCard label="Verifications" value="5,600" icon={BarChart3} change="+12.5%" />
      </div>
    </div>
  );
}
