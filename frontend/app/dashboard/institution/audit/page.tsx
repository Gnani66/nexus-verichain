"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ScrollText, Loader2, ExternalLink, ArrowLeft } from "lucide-react";
import Timeline from "@/src/components/lifecycle/Timeline";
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

export default function InstitutionAuditPage() {
  const router = useRouter();
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [credentialFilter, setCredentialFilter] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get(`/audit/all`);
        setEvents(data?.data || []);
      } catch { /**/ }
      finally { setLoading(false); }
    })();
  }, []);

  useEffect(() => {
    if (!credentialFilter) return;
    (async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get(`/audit/${credentialFilter}`);
        setEvents(data?.data || []);
      } catch { setEvents([]); }
      finally { setLoading(false); }
    })();
  }, [credentialFilter]);

  const handleShowAll = () => {
    setCredentialFilter("");
    setLoading(true);
    apiClient.get("/audit/all").then(({ data }) => setEvents(data?.data || [])).catch(() => {}).finally(() => setLoading(false));
  };

  if (loading && events.length === 0) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div className="mx-auto max-w-4xl">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-xs text-[#62605A] hover:text-[#151515]">
        <ArrowLeft className="size-3" /> Back
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#151515]">Audit Trail</h2>
          <p className="mt-1 text-sm text-[#4B4A45]">Full lifecycle history for all credentials.</p>
        </div>
        <button onClick={handleShowAll}
          className="rounded-lg border border-[#151515]/10 px-4 py-2 text-xs font-medium text-[#62605A] hover:bg-[#F7F5F0]">
          Show All
        </button>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-3">
          <input value={credentialFilter} onChange={(e) => setCredentialFilter(e.target.value)}
            placeholder="Filter by credential ID..."
            className="flex-1 rounded-lg border border-[#151515]/10 bg-[#FFFEFA] px-4 py-2.5 text-sm outline-none focus:border-[#151515]/30" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
        <div className="flex items-center gap-2 mb-2">
          <ScrollText className="size-4 text-[#62605A]" />
          <span className="text-xs font-medium text-[#62605A]">
            {events.length} event{events.length !== 1 ? "s" : ""}
          </span>
        </div>
        <Timeline events={events} loading={loading} emptyMessage="No audit events found. Issue, share, or verify a credential to populate the audit trail." />
      </div>
    </div>
  );
}
