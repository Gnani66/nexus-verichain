"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ShieldCheck, XCircle, ExternalLink, User, Building2, Clock, Loader2 } from "lucide-react";
import { verifyCredential } from "@/src/hooks/useCredential";
import { CHAIN_CONFIG } from "@/src/lib/contracts";
import VerificationCard from "@/src/components/employer/VerificationCard";
import VerificationTimeline from "@/src/components/employer/VerificationTimeline";
import apiClient from "@/lib/api";

interface OwnerInfo {
  name?: string;
  email?: string;
  verichain_id?: string;
  wallet_address?: string;
}

interface CredentialData {
  credential_name?: string;
  certificate_cid?: string;
  metadata_cid?: string;
  tx_hash?: string;
  owner_id?: string;
  issuer_id?: string;
  status?: string;
}

export default function SharedCredentialPage() {
  const params = useParams();
  const token = params.token as string;
  const [cred, setCred] = useState<CredentialData | null>(null);
  const [owner, setOwner] = useState<OwnerInfo>({});
  const [onChain, setOnChain] = useState<{ valid: boolean; revoked: boolean; issuer: string; timestamp: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const { data } = await apiClient.get(`/verification/share/${token}`);
        if (!data.success) { setError("Share link not found"); return; }
        setCred(data.credential);
        setOwner(data.owner || {});
        if (data.credential?.id) {
          try {
            const info = await verifyCredential(data.credential.id);
            setOnChain(info);
            await apiClient.post("/verification/log", {
              credential_id: data.credential.id,
              candidate_id: data.credential.owner_id || "",
              wallet: "",
              status: info.valid ? "verified" : "failed",
            }).catch(() => {});
          } catch { /**/ }
        }
      } catch { setError("Share link invalid or expired"); }
      finally { setLoading(false); }
    })();
  }, [token]);

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0]"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  if (error) return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0] p-5">
      <div className="w-full max-w-md rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-10 text-center">
        <XCircle className="mx-auto size-10 text-red-400" />
        <h2 className="mt-4 text-lg font-semibold text-[#151515]">{error}</h2>
        <p className="mt-2 text-sm text-[#4B4A45]">The share link may have expired or been revoked.</p>
      </div>
    </div>
  );

  const valid = onChain?.valid ?? false;
  const revoked = onChain?.revoked ?? false;

  return (
    <div className="min-h-screen bg-[#F7F5F0] py-10">
      <div className="mx-auto max-w-2xl px-5">
        {/* Verification Banner */}
        <div className={`rounded-2xl p-8 text-center mb-6 ${valid ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
          {valid ? (
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="size-16 text-green-600" />
              <h1 className="text-3xl font-bold text-green-800">Verified Credential</h1>
              <p className="text-sm text-green-700">This credential has been verified on the Polygon Amoy blockchain.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <XCircle className="size-16 text-red-500" />
              <h1 className="text-3xl font-bold text-red-800">{revoked ? "Revoked Credential" : "Invalid Credential"}</h1>
              <p className="text-sm text-red-700">
                {revoked ? "This credential has been revoked by the issuer." : "This credential could not be verified on-chain."}
              </p>
            </div>
          )}
        </div>

        {/* Candidate Info */}
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6 mb-6">
          <h3 className="text-sm font-semibold text-[#151515]">Candidate Information</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <span className="text-xs font-medium text-[#62605A]">Name</span>
              <p className="mt-0.5 text-sm font-semibold text-[#151515]">{owner.name || "—"}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-[#62605A]">Email</span>
              <p className="mt-0.5 text-sm text-[#151515]">{owner.email || "—"}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-[#62605A]">VeriChain ID</span>
              <p className="mt-0.5 text-sm font-semibold text-[#135E59]">{owner.verichain_id || "—"}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-[#62605A]">Wallet</span>
              <p className="mt-0.5 text-sm text-[#151515] break-all">
                {owner.wallet_address ? `${owner.wallet_address.slice(0, 6)}...${owner.wallet_address.slice(-4)}` : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Credential Card */}
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6 mb-6">
          <h3 className="text-sm font-semibold text-[#151515]">Credential Details</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <span className="text-xs font-medium text-[#62605A]">Credential</span>
              <p className="mt-0.5 text-sm font-semibold text-[#151515]">{cred?.credential_name || "—"}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-[#62605A]">Status</span>
              <p className={`mt-0.5 text-sm font-semibold ${valid ? "text-green-700" : "text-red-600"}`}>
                {revoked ? "Revoked" : valid ? "Active" : "Invalid"}
              </p>
            </div>
            {onChain && (
              <>
                <div>
                  <span className="text-xs font-medium text-[#62605A]">Issuer</span>
                  <p className="mt-0.5 text-sm text-[#151515]">{onChain.issuer.slice(0, 6)}...{onChain.issuer.slice(-4)}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#62605A]">Issued</span>
                  <p className="mt-0.5 text-sm text-[#151515]">{new Date(onChain.timestamp * 1000).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Blockchain Proof */}
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6 mb-6">
          <h3 className="text-sm font-semibold text-[#151515]">Blockchain Proof</h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <ShieldCheck className={`size-5 ${valid ? "text-green-600" : "text-red-500"}`} />
              <span className={valid ? "text-green-700" : "text-red-600"}>
                {valid ? "Blockchain Proof Verified" : "Blockchain Proof Failed"}
              </span>
            </div>
            {onChain && (
              <p className="text-xs text-[#76736B]">
                Verified on Polygon Amoy at {new Date().toLocaleString()} | Issuer: {onChain.issuer.slice(0, 6)}...{onChain.issuer.slice(-4)}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          {cred?.certificate_cid && (
            <a href={`https://gateway.pinata.cloud/ipfs/${cred.certificate_cid}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-[#135E59] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0E4E4A]">
              View Certificate <ExternalLink className="size-4" />
            </a>
          )}
          {cred?.tx_hash && (
            <a href={`${CHAIN_CONFIG.blockExplorerUrl}/tx/${cred.tx_hash}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925]">
              View on Blockchain <ExternalLink className="size-4" />
            </a>
          )}
        </div>

        <p className="text-center text-[10px] text-[#76736B]">Powered by VeriChain Nexus</p>
      </div>
    </div>
  );
}
