"use client";

import { useEffect, useState } from "react";
import { Clock, Share2, ExternalLink, Loader2 } from "lucide-react";
import apiClient from "@/lib/api";

interface ShareLog {
  id: string;
  credential_id: string;
  expires_at: string;
  created_at: string;
  link?: string;
}

export default function ShareHistoryPage() {
  const [shares, setShares] = useState<ShareLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get("/share/list");
        setShares(data?.data || []);
      } catch { /**/ }
      finally { setLoading(false); }
    })();
  }, []);

  if (loading) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">Share Center</h2>
      <p className="mt-1 text-sm text-[#4B4A45]">Manage your shared credential links.</p>

      {shares.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-12 text-center">
          <Share2 className="mx-auto size-8 text-[#62605A]" />
          <p className="mt-3 text-sm text-[#4B4A45]">No shares created yet.</p>
          <p className="mt-1 text-xs text-[#76736B]">Go to your wallet, open a credential, and click Share.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {shares.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
              <div>
                <p className="text-sm font-medium text-[#151515]">{s.credential_id}</p>
                <p className="mt-0.5 text-xs text-[#76736B]">
                  <Clock className="mr-1 inline size-3" />
                  {s.created_at ? new Date(s.created_at).toLocaleDateString() : "Unknown"}
                </p>
              </div>
              {s.link && (
                <a href={s.link} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-[#135E59] hover:underline">
                  Open <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
