"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Search, ExternalLink, QrCode, Loader2, User, Building2, Clock, Bookmark, XCircle } from "lucide-react";
import { verifyCredential } from "@/src/hooks/useCredential";
import { CHAIN_CONFIG } from "@/src/lib/contracts";
import QRScanner from "@/src/components/employer/QRScanner";
import VerificationCard from "@/src/components/employer/VerificationCard";
import apiClient from "@/lib/api";

export default function EmployerVerifyPage() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    valid: boolean; revoked: boolean; owner: string; issuer: string; timestamp: Date;
    credentialName?: string; credentialId?: string; ownerName?: string; verichainId?: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const extractCredentialId = (val: string): string => {
    const shareMatch = val.match(/share\/([a-f0-9-]+)/i);
    if (shareMatch) return shareMatch[1];
    return val.trim();
  };

  const handleVerify = async () => {
    const credentialId = extractCredentialId(input);
    if (!credentialId) return;
    setLoading(true); setError(""); setResult(null); setSaved(false);
    try {
      const info = await verifyCredential(credentialId);
      let credentialName = credentialId;
      let ownerName = "";
      let verichainId = "";
      try {
        const { data: offChain } = await apiClient.get(`/credential/search?id=${credentialId}`);
        if (offChain?.success) {
          credentialName = offChain.data.credential_name || credentialId;
        }
      } catch { /**/ }
      try {
        const { data: shareData } = await apiClient.get(`/verification/share/${credentialId}`);
        if (shareData?.owner) {
          ownerName = shareData.owner.name || "";
          verichainId = shareData.owner.verichain_id || "";
        }
      } catch { /**/ }
      setResult({
        valid: info.valid, revoked: info.revoked,
        owner: info.owner, issuer: info.issuer,
        timestamp: new Date(info.timestamp * 1000),
        credentialName, credentialId, ownerName, verichainId,
      });
      try {
        await apiClient.post("/verification/log", {
          credential_id: credentialId, candidate_id: info.owner,
          wallet: "", status: info.valid ? "verified" : "failed",
        });
      } catch { /**/ }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Credential not found or invalid");
    } finally { setLoading(false); }
  };

  const handleScan = async (token: string) => {
    setInput(token);
    setTimeout(() => handleVerify(), 300);
  };

  const handleSaveCandidate = async () => {
    if (!result) return;
    setSaving(true);
    try {
      await apiClient.post("/verification/save", { wallet: "", candidate_id: result.owner });
      setSaved(true);
    } catch { /**/ }
    finally { setSaving(false); }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="text-2xl font-bold text-[#151515]">Verify Credential</h2>
      <p className="mt-1 text-sm text-[#4B4A45]">Paste a share link, enter a credential ID, or scan a QR code.</p>

      <div className="mt-6 flex gap-3">
        <input value={input} onChange={(e) => setInput(e.target.value)}
          placeholder="Paste share link or credential ID..."
          className="flex-1 rounded-lg border border-[#151515]/10 bg-[#FFFEFA] px-4 py-2.5 text-sm outline-none focus:border-[#151515]/30"
        />
        <button onClick={handleVerify} disabled={loading || !input.trim()}
          className="flex items-center gap-2 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925] disabled:opacity-50">
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
          {loading ? "Verifying..." : "Verify"}
        </button>
        <QRScanner onScan={handleScan} />
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

        {result && (
        <div className="mt-6">
          {result.revoked && (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <XCircle className="mx-auto size-12 text-red-500" />
              <h2 className="mt-3 text-xl font-bold text-red-800">Credential Revoked</h2>
              <p className="mt-1 text-sm text-red-700">This credential has been revoked by the issuer. It is no longer valid.</p>
            </div>
          )}
          {!result.valid && !result.revoked && (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <XCircle className="mx-auto size-12 text-red-500" />
              <h2 className="mt-3 text-xl font-bold text-red-800">Invalid Credential</h2>
              <p className="mt-1 text-sm text-red-700">This credential could not be verified on-chain.</p>
            </div>
          )}
          <VerificationCard
            credentialName={result.credentialName}
            candidateName={result.ownerName}
            verichainId={result.verichainId}
            issuer={`${result.issuer.slice(0, 6)}...${result.issuer.slice(-4)}`}
            valid={result.valid}
            revoked={result.revoked}
            onViewCertificate={() => window.open(`https://amoy.polygonscan.com/tx/${result.credentialId}`, "_blank")}
            onViewBlockchain={() => window.open(`${CHAIN_CONFIG.blockExplorerUrl}/address/${result.issuer}`, "_blank")}
          />

          <div className="mt-4 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
            <h3 className="text-sm font-semibold text-[#151515]">Verification Details</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
                <div className="flex items-center gap-2">
                  <User className="size-4 text-[#62605A]" />
                  <span className="text-xs font-medium text-[#62605A]">Owner Wallet</span>
                </div>
                <p className="mt-1 text-sm text-[#151515] break-all">{result.owner.slice(0, 6)}...{result.owner.slice(-4)}</p>
              </div>
              <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
                <div className="flex items-center gap-2">
                  <Building2 className="size-4 text-[#62605A]" />
                  <span className="text-xs font-medium text-[#62605A]">Issuer</span>
                </div>
                <p className="mt-1 text-sm text-[#151515] break-all">{result.issuer.slice(0, 6)}...{result.issuer.slice(-4)}</p>
              </div>
              <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-[#62605A]" />
                  <span className="text-xs font-medium text-[#62605A]">Issued</span>
                </div>
                <p className="mt-1 text-sm text-[#151515]">{result.timestamp.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
              </div>
              <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-green-600" />
                  <span className="text-xs font-medium text-[#62605A]">On-Chain Status</span>
                </div>
                <p className="mt-1 text-sm font-medium text-green-700">Confirmed on Polygon Amoy</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={handleSaveCandidate} disabled={saving || saved}
                className="flex items-center gap-2 rounded-lg bg-[#135E59] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0E4E4A] disabled:opacity-50">
                <Bookmark className="size-4" /> {saved ? "Saved" : saving ? "Saving..." : "Save Candidate"}
              </button>
              {result.credentialId && (
                <a href={`${CHAIN_CONFIG.blockExplorerUrl}/address/${result.issuer}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-[#151515]/10 px-5 py-2.5 text-sm font-medium text-[#151515] hover:bg-[#F7F5F0]">
                  View on Polygon <ExternalLink className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
