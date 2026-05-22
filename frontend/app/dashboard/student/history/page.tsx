"use client";

import { useEffect, useState } from "react";
import { Award, ExternalLink, Loader2 } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";
import Timeline from "@/src/components/lifecycle/Timeline";
import StatusBadge from "@/src/components/lifecycle/StatusBadge";
import apiClient from "@/lib/api";

interface AuditEvent {
  id: string;
  credential_id: string;
  event_type: string;
  actor: string;
  details: string;
  tx_hash: string;
  created_at: string;
}

interface CredentialInfo {
  id: string;
  credential_name: string;
  status: string;
  issue_date: string;
}

export default function StudentHistoryPage() {
  const { user } = useAuth();
  const [creds, setCreds] = useState<CredentialInfo[]>([]);
  const [selectedCred, setSelectedCred] = useState<string | null>(null);
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loadingCreds, setLoadingCreds] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(false);

  useEffect(() => {
    if (!user?.wallet_address) return;
    (async () => {
      try {
        const { data } = await apiClient.get(`/credential/student-list?wallet=${user.wallet_address}`);
        setCreds(data?.data || []);
        if (data?.data?.length > 0) setSelectedCred(data.data[0].id);
      } catch { /**/ }
      finally { setLoadingCreds(false); }
    })();
  }, [user?.wallet_address]);

  useEffect(() => {
    if (!selectedCred) return;
    (async () => {
      setLoadingEvents(true);
      try {
        const { data } = await apiClient.get(`/audit/${selectedCred}`);
        setEvents(data?.data || []);
      } catch { setEvents([]); }
      finally { setLoadingEvents(false); }
    })();
  }, [selectedCred]);

  if (loadingCreds) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#151515]">Verification History</h2>
        <p className="mt-1 text-sm text-[#4B4A45]">Full audit trail for each credential.</p>
      </div>

      {creds.length === 0 ? (
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-12 text-center">
          <Award className="mx-auto size-10 text-[#62605A]" />
          <p className="mt-4 text-sm text-[#4B4A45]">No credentials issued yet.</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <h3 className="mb-3 text-sm font-semibold text-[#151515]">Your Credentials</h3>
            <div className="space-y-2">
              {creds.map((cred) => (
                <button
                  key={cred.id}
                  onClick={() => setSelectedCred(cred.id)}
                  className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
                    selectedCred === cred.id
                      ? "border-[#135E59] bg-[#135E59]/5"
                      : "border-[#151515]/10 bg-[#FFFEFA] hover:bg-[#F7F5F0]"
                  }`}
                >
                  <p className="text-sm font-medium text-[#151515]">{cred.credential_name || cred.id}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <StatusBadge status={(cred.status as "revoked" | "issued" | "verified" | "shared") || "issued"} size="sm" />
                    <span className="text-[10px] text-[#76736B]">
                      {new Date(cred.issue_date || Date.now()).toLocaleDateString()}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#151515]">
                  Timeline: {creds.find((c) => c.id === selectedCred)?.credential_name || selectedCred}
                </h3>
                {selectedCred && (
                  <a
                    href={`/dashboard/student/credentials/${selectedCred}`}
                    className="flex items-center gap-1 text-xs text-[#135E59] hover:underline"
                  >
                    View detail <ExternalLink className="size-3" />
                  </a>
                )}
              </div>
              <Timeline events={events} loading={loadingEvents} emptyMessage="No audit events for this credential yet." />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
