import { Award, ShieldCheck, Share2, History } from "lucide-react";
import StatCard from "@/src/components/dashboard/StatCard";

export default function StudentDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">Welcome back, Gnanesh</h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Manage your credentials and share proof securely.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Credentials Owned"
          value="12"
          icon={Award}
          change="+2 this month"
        />
        <StatCard
          label="Trust Score"
          value="98%"
          icon={ShieldCheck}
        />
        <StatCard
          label="Shares"
          value="24"
          icon={Share2}
          change="+5 this month"
        />
        <StatCard
          label="Verification Requests"
          value="8"
          icon={History}
        />
      </div>
    </div>
  );
}
