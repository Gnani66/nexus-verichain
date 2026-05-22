"use client";

import { useEffect, useState } from "react";
import { Award, Share2, ShieldCheck, Wallet, ArrowRight, Loader2, GraduationCap } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";
import PassportTimeline from "@/src/components/student/PassportTimeline";
import apiClient from "@/lib/api";

interface CredentialBrief {
  id: string;
  name: string;
  issuer: string;
  timestamp: number;
  valid: boolean;
}

export default function StudentOverview() {
  const { user } = useAuth();
  const [creds, setCreds] = useState<CredentialBrief[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.wallet_address) return;
    (async () => {
      try {
        const { data: ids } = await apiClient.get(`/credential/student-list?wallet=${user.wallet_address}`);
        if (ids?.data) setCreds(ids.data);
      } catch {
        /**/
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.wallet_address]);

  const timelineEvents = creds.slice(0, 5).map((c) => ({
    year: new Date(c.timestamp * 1000).getFullYear().toString(),
    title: c.name,
    subtitle: c.valid ? "Verified on-chain" : "Revoked",
  }));

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex size-14 items-center justify-center rounded-full bg-[#EFECE3]">
          <GraduationCap className="size-7 text-[#62605A]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#151515]">
            Welcome, {user?.name || "Student"}
          </h2>
          <p className="text-sm text-[#4B4A45]">{user?.verichain_id || ""}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <Award className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-3 text-2xl font-bold text-[#151515]">{loading ? "—" : creds.length}</p>
          <p className="text-xs text-[#4B4A45]">Credentials Owned</p>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <Share2 className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-3 text-2xl font-bold text-[#151515]">0</p>
          <p className="text-xs text-[#4B4A45]">Shares Created</p>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <ShieldCheck className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-3 text-2xl font-bold text-[#151515]">{loading ? "—" : creds.filter((c) => c.valid).length}</p>
          <p className="text-xs text-[#4B4A45]">Verification Requests</p>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
            <Wallet className="size-5 text-[#62605A]" />
          </div>
          <p className="mt-3 text-2xl font-bold text-[#151515]">{user?.wallet_address ? "Connected" : "—"}</p>
          <p className="text-xs text-[#4B4A45]">Wallet Status</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {timelineEvents.length > 0 && (
          <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
            <h3 className="text-base font-semibold text-[#151515]">Credential Timeline</h3>
            <p className="mt-0.5 text-xs text-[#4B4A45]">Your lifelong learning journey</p>
            <div className="mt-5">
              <PassportTimeline events={timelineEvents} />
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
          <h3 className="text-base font-semibold text-[#151515]">Recent Activity</h3>
          <p className="mt-0.5 text-xs text-[#4B4A45]">Latest updates from your credentials</p>
          <div className="mt-5 space-y-3">
            {loading ? (
              <div className="flex justify-center py-6"><Loader2 className="size-5 animate-spin text-[#62605A]" /></div>
            ) : creds.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#76736B]">No activity yet.</p>
            ) : (
              creds.slice(0, 5).map((c) => (
                <a
                  key={c.id}
                  href={`/dashboard/student/credentials/${c.id}`}
                  className="flex items-center justify-between rounded-lg border border-[#151515]/5 bg-[#F7F5F0] px-4 py-3 transition-colors hover:bg-[#EFECE3]"
                >
                  <div>
                    <p className="text-sm font-medium text-[#151515]">{c.name}</p>
                    <p className="text-xs text-[#76736B]">{c.valid ? "Received" : "Revoked"} &middot; {new Date(c.timestamp * 1000).toLocaleDateString()}</p>
                  </div>
                  <ArrowRight className="size-4 text-[#62605A]" />
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
