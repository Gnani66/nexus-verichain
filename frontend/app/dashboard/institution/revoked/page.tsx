"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { XCircle, ExternalLink, Loader2, ArrowLeft, Search } from "lucide-react";
import StatusBadge from "@/src/components/lifecycle/StatusBadge";
import apiClient from "@/lib/api";

interface RevokedCredential {
  id: string;
  credential_name: string;
  owner_id: string;
  issuer_id: string;
  tx_hash: string;
  status: string;
  created_at: string;
  issue_date?: string;
}

export default function RevokedCredentialsPage() {
  const router = useRouter();
  const [creds, setCreds] = useState<RevokedCredential[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get("/revocation/list/");
        setCreds(data?.data?.filter((c: RevokedCredential) => c.status === "revoked") || []);
      } catch { /**/ }
      finally { setLoading(false); }
    })();
  }, []);

  const filtered = creds.filter((c) =>
    !search || c.credential_name?.toLowerCase().includes(search.toLowerCase()) || c.id?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div className="mx-auto max-w-4xl">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-xs text-[#62605A] hover:text-[#151515]">
        <ArrowLeft className="size-3" /> Back
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#151515]">Revoked Credentials</h2>
          <p className="mt-1 text-sm text-[#4B4A45]">{creds.length} credential{creds.length !== 1 ? "s" : ""} revoked</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#62605A]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search revoked credentials..."
            className="w-full rounded-lg border border-[#151515]/10 bg-[#FFFEFA] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#151515]/30" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-12 text-center">
          <XCircle className="mx-auto size-10 text-[#c4c2b9]" />
          <p className="mt-4 text-sm text-[#76736B]">No revoked credentials found.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {filtered.map((cred) => (
            <div key={cred.id} className="rounded-2xl border border-red-200/50 bg-[#FFFEFA] p-5 transition-colors hover:bg-red-50/30">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-[#151515]">{cred.credential_name || "Unnamed Credential"}</h3>
                    <StatusBadge status="revoked" size="sm" />
                  </div>
                  <div className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                    <p className="text-xs text-[#62605A]">
                      ID: <span className="text-[#151515]">{cred.id.length > 20 ? `${cred.id.slice(0, 10)}...` : cred.id}</span>
                    </p>
                    <p className="text-xs text-[#62605A]">
                      Owner: <span className="text-[#151515]">{cred.owner_id?.slice(0, 6)}...{cred.owner_id?.slice(-4)}</span>
                    </p>
                    <p className="text-xs text-[#62605A]">
                      Issued: <span className="text-[#151515]">{new Date(cred.created_at || cred.issue_date || Date.now()).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                    </p>
                    <p className="text-xs text-[#62605A]">
                      Revoked: <span className="text-[#151515]">Today</span>
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => router.push(`/dashboard/student/credentials/${cred.id}`)}
                    className="rounded-lg border border-[#151515]/10 px-3 py-1.5 text-xs font-medium text-[#151515] hover:bg-[#F7F5F0]">
                    View Timeline
                  </button>
                  {cred.tx_hash && (
                    <a href={`https://amoy.polygonscan.com/tx/${cred.tx_hash}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 rounded-lg border border-[#151515]/10 px-3 py-1.5 text-xs font-medium text-[#62605A] hover:bg-[#F7F5F0]">
                      <ExternalLink className="size-3" /> TX
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
