"use client";

import { useState, useEffect } from "react";
import { Award, ExternalLink, ShieldCheck, GraduationCap, Wallet, IdCard, Building2, Loader2 } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";
import { useWallet } from "@/src/hooks/useWallet";
import { getCredentialsByOwner, verifyCredential } from "@/src/hooks/useCredential";
import apiClient from "@/lib/api";

interface DisplayCredential {
  id: string;
  name: string;
  issuer: string;
  timestamp: number;
  valid: boolean;
  revoked: boolean;
  metadataCID: string;
  txHash?: string;
}

interface Profile {
  name: string;
  email: string;
  verichain_id: string;
  wallet_address: string;
  institution: string;
  credentials_count: number;
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const { address, connect, isConnecting } = useWallet();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [creds, setCreds] = useState<DisplayCredential[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;
    apiClient.get("/student/profile", { params: { email: user.email } })
      .then(({ data }) => { if (data.success) setProfile(data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user?.email]);

  useEffect(() => {
    if (!address) return;
    (async () => {
      try {
        const ids: string[] = await getCredentialsByOwner(address);
        const results = await Promise.allSettled(
          ids.map(async (id) => {
            const info = await verifyCredential(id);
            const { data } = await apiClient.get(`/credential/search?id=${id}`);
            return {
              id,
              name: data?.data?.credential_name || id,
              issuer: info.issuer,
              timestamp: info.timestamp,
              valid: info.valid,
              revoked: info.revoked,
              metadataCID: "",
              txHash: data?.data?.tx_hash,
            } satisfies DisplayCredential;
          })
        );
        setCreds(
          results
            .filter((r) => r.status === "fulfilled")
            .map((r) => (r as PromiseFulfilledResult<DisplayCredential>).value)
        );
      } catch { /* silent */ }
    })();
  }, [address]);

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  const displayWallet = address || profile?.wallet_address || "";

  return (
    <div>
      {/* Profile Card */}
      <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#EFECE3]">
              <GraduationCap className="size-7 text-[#62605A]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#151515]">{profile?.name || "Student"}</h2>
              <p className="text-sm text-[#4B4A45]">{profile?.email}</p>
            </div>
          </div>
          {!address ? (
            <button onClick={connect} disabled={isConnecting}
              className="flex items-center gap-2 rounded-lg bg-[#151515] px-4 py-2 text-sm font-medium text-white hover:bg-[#2A2925] disabled:opacity-50">
              <Wallet className="size-4" />{isConnecting ? "Connecting..." : "Connect Wallet"}
            </button>
          ) : (
            <span className="rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs text-green-700">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-3">
            <div className="flex items-center gap-2">
              <IdCard className="size-4 text-[#62605A]" />
              <span className="text-xs font-medium text-[#62605A]">VeriChain ID</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#151515]">{profile?.verichain_id || "—"}</p>
          </div>
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-3">
            <div className="flex items-center gap-2">
              <Building2 className="size-4 text-[#62605A]" />
              <span className="text-xs font-medium text-[#62605A]">Institution</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#151515]">{profile?.institution || "—"}</p>
          </div>
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-3">
            <div className="flex items-center gap-2">
              <Award className="size-4 text-[#62605A]" />
              <span className="text-xs font-medium text-[#62605A]">Credentials</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#151515]">{profile?.credentials_count || 0}</p>
          </div>
        </div>

        {displayWallet && (
          <div className="mt-3 rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-3">
            <span className="text-xs font-medium text-[#62605A]">Wallet Address</span>
            <p className="mt-0.5 break-all text-sm text-[#151515]">{displayWallet}</p>
          </div>
        )}
      </div>

      {/* Credentials List */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-[#151515]">My Credentials</h3>
        <p className="mt-1 text-sm text-[#4B4A45]">Blockchain-verified credentials issued to your wallet.</p>

        {!displayWallet ? (
          <div className="mt-4 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-10 text-center">
            <Wallet className="mx-auto size-8 text-[#62605A]" />
            <p className="mt-2 text-sm text-[#76736B]">Connect your wallet to view on-chain credentials.</p>
            <button onClick={connect} disabled={isConnecting}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925]">
              {isConnecting ? "Connecting..." : "Connect MetaMask"}
            </button>
          </div>
        ) : creds.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-10 text-center">
            <Award className="mx-auto size-8 text-[#62605A]" />
            <p className="mt-2 text-sm text-[#76736B]">No credentials found for your wallet.</p>
            <p className="mt-1 text-xs text-[#76736B]">Ask your institution to issue credentials to your VeriChain ID.</p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {creds.map((cred) => (
              <div key={cred.id} className="flex items-center justify-between rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5">
                <div>
                  <p className="text-base font-semibold text-[#151515]">{cred.name}</p>
                  <p className="mt-0.5 text-xs text-[#76736B]">
                    Issued by: {cred.issuer.slice(0, 6)}...{cred.issuer.slice(-4)} &middot;{" "}
                    {new Date(cred.timestamp * 1000).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {cred.valid ? (
                    <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                      <ShieldCheck className="size-3.5" /> Active
                    </span>
                  ) : (
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600">Revoked</span>
                  )}
                  <a href={`/dashboard/student/credentials/${cred.id}`}
                    className="flex items-center gap-1 text-xs text-[#62605A] hover:text-[#151515]">
                    Details <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
