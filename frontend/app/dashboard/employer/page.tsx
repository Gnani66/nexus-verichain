"use client";

import { useEffect, useState } from "react";
import { Loader2, ShieldCheck, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";
import EmployerStats from "@/src/components/employer/EmployerStats";
import VerificationTimeline from "@/src/components/employer/VerificationTimeline";
import apiClient from "@/lib/api";

interface Stats {
  total_verifications: number;
  saved_candidates: number;
  recent_verifications: Array<{
    id: string;
    credential_id: string;
    created_at: string;
    status?: string;
  }>;
}

export default function EmployerOverview() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get("/verification/stats");
        if (data.success) setStats(data.data);
      } catch { /**/ }
      finally { setLoading(false); }
    })();
  }, []);

  if (loading) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#151515]">Employer Dashboard</h2>
          <p className="mt-1 text-sm text-[#4B4A45]">Verify credentials and manage candidates.</p>
        </div>
        <button onClick={() => router.push("/dashboard/employer/verify")}
          className="flex items-center gap-2 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925]">
          <ShieldCheck className="size-4" /> Verify Now
        </button>
      </div>

      <div className="mt-6">
        <EmployerStats stats={stats} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
          <h3 className="text-base font-semibold text-[#151515]">Recent Verifications</h3>
          <div className="mt-4">
            <VerificationTimeline logs={stats?.recent_verifications || []} />
          </div>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
          <h3 className="text-base font-semibold text-[#151515]">Quick Actions</h3>
          <div className="mt-4 space-y-3">
            <button onClick={() => router.push("/dashboard/employer/verify")}
              className="flex w-full items-center justify-between rounded-lg border border-[#151515]/5 bg-[#F7F5F0] px-4 py-3 text-left hover:bg-[#EFECE3]">
              <div>
                <p className="text-sm font-medium text-[#151515]">Verify a Credential</p>
                <p className="text-xs text-[#76736B]">Paste a link or enter a credential ID</p>
              </div>
              <ExternalLink className="size-4 text-[#62605A]" />
            </button>
            <button onClick={() => router.push("/dashboard/employer/candidates")}
              className="flex w-full items-center justify-between rounded-lg border border-[#151515]/5 bg-[#F7F5F0] px-4 py-3 text-left hover:bg-[#EFECE3]">
              <div>
                <p className="text-sm font-medium text-[#151515]">Saved Candidates</p>
                <p className="text-xs text-[#76736B]">View your bookmarked profiles</p>
              </div>
              <ExternalLink className="size-4 text-[#62605A]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
