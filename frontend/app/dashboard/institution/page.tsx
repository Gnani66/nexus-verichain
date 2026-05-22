"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Users, Award, ShieldCheck, ExternalLink, ArrowRight, GraduationCap } from "lucide-react";
import apiClient from "@/lib/api";
import { CHAIN_CONFIG } from "@/src/lib/contracts";

interface InstitutionStatus {
  id: string;
  status: "pending" | "approved" | "rejected";
  wallet_address: string;
}

interface Stats {
  total_students: number;
  total_credentials: number;
  recent_credentials: Array<{
    id: string;
    credential_name: string;
    owner_id: string;
    tx_hash: string;
    status: string;
    created_at: string;
  }>;
}

export default function InstitutionDashboard() {
  const router = useRouter();
  const [institution, setInstitution] = useState<InstitutionStatus | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get("/institution/");
        const list: InstitutionStatus[] = data.data ?? [];
        if (list.length === 0) { router.replace("/dashboard/institution/onboarding"); return; }
        const last = list[list.length - 1];
        if (last.status === "pending") { router.replace("/dashboard/institution/pending"); return; }
        if (last.status === "rejected") { router.replace("/dashboard/institution/onboarding?rejected=1"); return; }
        setInstitution(last);
      } catch { router.replace("/dashboard/institution/onboarding"); return; }
      finally { setChecking(false); }
    })();
  }, [router]);

  useEffect(() => {
    if (!institution) return;
    apiClient.get("/institution/stats").then(({ data }) => {
      if (data.success) setStats(data.data);
    }).catch(() => {});
  }, [institution]);

  if (checking) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div>
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#151515]">Institution Dashboard</h2>
          <p className="mt-1 text-sm text-[#4B4A45]">Overview of your institution&apos;s credential activity.</p>
        </div>
        <button onClick={() => router.push("/dashboard/institution/issue")}
          className="flex items-center gap-2 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925]">
          <Award className="size-4" /> Issue Certificate
        </button>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <Users className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-4 text-2xl font-bold text-[#151515]">{stats?.total_students ?? "—"}</p>
          <p className="mt-1 text-sm text-[#4B4A45]">Total Students</p>
        </div>

        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <Award className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-4 text-2xl font-bold text-[#151515]">{stats?.total_credentials ?? "—"}</p>
          <p className="mt-1 text-sm text-[#4B4A45]">Credentials Issued</p>
        </div>

        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <GraduationCap className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-4 text-2xl font-bold text-[#151515]">{stats?.total_students ?? "—"}</p>
          <p className="mt-1 text-sm text-[#4B4A45]">Active Students</p>
        </div>

        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <ShieldCheck className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-4 text-2xl font-bold text-[#151515]">{institution?.status === "approved" ? "Verified" : "Pending"}</p>
          <p className="mt-1 text-sm text-[#4B4A45]">Issuer Status</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <button onClick={() => router.push("/dashboard/institution/issue")}
          className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5 text-left transition-colors hover:bg-[#F7F5F0]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#135E59]/10">
                <Award className="size-5 text-[#135E59]" />
              </div>
              <div>
                <p className="font-semibold text-[#151515]">Issue Certificate</p>
                <p className="text-xs text-[#76736B]">Select students and issue on-chain credentials</p>
              </div>
            </div>
            <ArrowRight className="size-5 text-[#62605A]" />
          </div>
        </button>

        <button onClick={() => router.push("/dashboard/institution/upload-students")}
          className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5 text-left transition-colors hover:bg-[#F7F5F0]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#62605A]/10">
                <Users className="size-5 text-[#62605A]" />
              </div>
              <div>
                <p className="font-semibold text-[#151515]">Upload Students</p>
                <p className="text-xs text-[#76736B]">Bulk-import student records via CSV</p>
              </div>
            </div>
            <ArrowRight className="size-5 text-[#62605A]" />
          </div>
        </button>
      </div>

      {/* Recent Issuances */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#151515]">Recent Issuances</h3>
          {stats && stats.recent_credentials.length > 0 && (
            <span className="text-xs text-[#76736B]">Last 5</span>
          )}
        </div>
        <div className="mt-4 space-y-2">
          {!stats ? (
            <div className="flex items-center justify-center py-10 text-sm text-[#62605A]">
              <Loader2 className="mr-2 size-4 animate-spin" /> Loading...
            </div>
          ) : stats.recent_credentials.length === 0 ? (
            <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-10 text-center">
              <Award className="mx-auto size-8 text-[#62605A]" />
              <p className="mt-3 text-sm text-[#4B4A45]">No credentials issued yet.</p>
              <p className="mt-1 text-xs text-[#76736B]">Click &quot;Issue Certificate&quot; above to get started.</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA]">
              {stats.recent_credentials.map((cred) => (
                <div key={cred.id} className="flex items-center justify-between border-b border-[#151515]/5 px-5 py-4 last:border-b-0">
                  <div>
                    <p className="text-sm font-medium text-[#151515]">{cred.credential_name}</p>
                    <p className="mt-0.5 text-xs text-[#76736B]">
                      Owner: {cred.owner_id.slice(0, 6)}...{cred.owner_id.slice(-4)} &middot; {new Date(cred.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {cred.status === "issued" ? (
                      <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
                        <ShieldCheck className="size-3" /> On-Chain
                      </span>
                    ) : (
                      <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600">Failed</span>
                    )}
                    {cred.tx_hash && (
                      <a href={`${CHAIN_CONFIG.blockExplorerUrl}/tx/${cred.tx_hash}`} target="_blank" rel="noopener noreferrer"
                        className="text-[#62605A] hover:text-[#151515]"><ExternalLink className="size-3.5" /></a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
