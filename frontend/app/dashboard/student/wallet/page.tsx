"use client";

import { useEffect, useState, useMemo } from "react";
import { Award, Share2, ShieldCheck, Wallet, Loader2 } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";
import IdentityHeader from "@/src/components/student/IdentityHeader";
import CredentialCard from "@/src/components/student/CredentialCard";
import CredentialFilters from "@/src/components/student/CredentialFilters";
import ShareModal from "@/src/components/student/ShareModal";
import apiClient from "@/lib/api";

interface DisplayCredential {
  id: string;
  name: string;
  issuer: string;
  timestamp: number;
  valid: boolean;
}

export default function WalletPage() {
  const { user } = useAuth();
  const [creds, setCreds] = useState<DisplayCredential[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [shareTarget, setShareTarget] = useState<{ id: string; name: string } | null>(null);
  const [qrTarget, setQrTarget] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    if (!user?.wallet_address) return;
    (async () => {
      try {
        const { data: ids } = await apiClient.get(`/credential/student-list?wallet=${user.wallet_address}`);
        if (ids?.data) {
          setCreds(ids.data);
        }
      } catch {
        /**/
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.wallet_address]);

  const filtered = useMemo(() => {
    let list = creds;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q));
    }
    if (filter !== "All") {
      const f = filter.toLowerCase().slice(0, -1);
      list = list.filter((c) => c.name.toLowerCase().includes(f));
    }
    return list;
  }, [creds, search, filter]);

  if (loading) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div>
      <IdentityHeader
        name={user?.name || "Student"}
        email={user?.email || ""}
        verichainId={user?.verichain_id || ""}
        walletAddress={user?.wallet_address || ""}
        onShareProfile={() => {}}
        onViewBlockchain={() => window.open("https://amoy.polygonscan.com", "_blank")}
      />

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-4">
          <Award className="size-5 text-[#62605A]" />
          <p className="mt-2 text-xl font-bold text-[#151515]">{creds.length}</p>
          <p className="text-xs text-[#4B4A45]">Credentials</p>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-4">
          <Share2 className="size-5 text-[#62605A]" />
          <p className="mt-2 text-xl font-bold text-[#151515]">0</p>
          <p className="text-xs text-[#4B4A45]">Shared</p>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-4">
          <ShieldCheck className="size-5 text-[#62605A]" />
          <p className="mt-2 text-xl font-bold text-[#151515]">{creds.filter((c) => c.valid).length}</p>
          <p className="text-xs text-[#4B4A45]">Verified</p>
        </div>
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-4">
          <Wallet className="size-5 text-[#62605A]" />
          <p className="mt-2 text-xl font-bold text-[#151515]">{user?.wallet_address ? "Active" : "—"}</p>
          <p className="text-xs text-[#4B4A45]">Wallet</p>
        </div>
      </div>

      <div className="mt-6">
        <CredentialFilters search={search} filter={filter} onSearchChange={setSearch} onFilterChange={setFilter} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-10 text-center">
            <p className="text-sm text-[#76736B]">No credentials found.</p>
          </div>
        )}
        {filtered.map((cred) => (
          <CredentialCard
            key={cred.id}
            {...cred}
            onShare={(id, name) => setShareTarget({ id, name })}
            onQR={(id, name) => setQrTarget({ id, name })}
          />
        ))}
      </div>

      {shareTarget && (
        <ShareModal
          credentialId={shareTarget.id}
          credentialName={shareTarget.name}
          open
          onClose={() => setShareTarget(null)}
        />
      )}

      {qrTarget && (
        <ShareModal
          credentialId={qrTarget.id}
          credentialName={qrTarget.name}
          open
          onClose={() => setQrTarget(null)}
        />
      )}
    </div>
  );
}
