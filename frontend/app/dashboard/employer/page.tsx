import { ShieldCheck, Bookmark, Clock, BarChart3 } from "lucide-react";
import StatCard from "@/src/components/dashboard/StatCard";

export default function EmployerDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">
        Employer Overview
      </h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Verify candidate credentials instantly.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Verifications" value="342" icon={ShieldCheck} />
        <StatCard label="Saved Candidates" value="28" icon={Bookmark} />
        <StatCard label="Pending Requests" value="12" icon={Clock} />
        <StatCard label="Recent Activity" value="156" icon={BarChart3} change="This week" />
      </div>
    </div>
  );
}
