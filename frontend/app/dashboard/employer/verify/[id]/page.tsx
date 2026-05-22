"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ShieldCheck, XCircle, ExternalLink, Clock, User, Building2 } from "lucide-react";
import { verifyCredential } from "@/src/hooks/useCredential";
import { CHAIN_CONFIG } from "@/src/lib/contracts";

interface VerifyResult {
  id: string;
  valid: boolean;
  revoked: boolean;
  owner: string;
  issuer: string;
  timestamp: Date;
}

export default function EmployerVerifyPage() {
  const params = useParams();
  const id = params.id as string;
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const info = await verifyCredential(id);
        setResult({
          id,
          valid: info.valid,
          revoked: info.revoked,
          owner: info.owner,
          issuer: info.issuer,
          timestamp: new Date(info.timestamp * 1000),
        });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Credential not found on-chain");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-[#76736B]">Verifying credential on Polygon...</p>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <XCircle className="mx-auto size-12 text-red-400" />
        <h2 className="mt-4 text-xl font-bold text-[#151515]">Verification Failed</h2>
        <p className="mt-2 text-sm text-[#4B4A45]">{error || "Credential ID not found on-chain"}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#151515]">Credential Verification</h2>
            <p className="mt-1 text-sm text-[#4B4A45] break-all">ID: {result.id}</p>
          </div>
          {result.valid ? (
            <span className="flex items-center gap-2 rounded-full bg-green-50 px-5 py-2">
              <ShieldCheck className="size-5 text-green-600" />
              <span className="text-sm font-semibold text-green-700">Verified</span>
            </span>
          ) : (
            <span className="flex items-center gap-2 rounded-full bg-red-50 px-5 py-2">
              <XCircle className="size-5 text-red-500" />
              <span className="text-sm font-semibold text-red-600">
                {result.revoked ? "Revoked" : "Invalid"}
              </span>
            </span>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
            <div className="flex items-center gap-2">
              <User className="size-4 text-[#62605A]" />
              <span className="text-xs font-medium text-[#62605A]">Credential Owner</span>
            </div>
            <p className="mt-1 text-sm text-[#151515] break-all">
              {result.owner}
            </p>
          </div>
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
            <div className="flex items-center gap-2">
              <Building2 className="size-4 text-[#62605A]" />
              <span className="text-xs font-medium text-[#62605A]">Issuing Institution</span>
            </div>
            <p className="mt-1 text-sm text-[#151515] break-all">
              {result.issuer}
            </p>
          </div>
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-[#62605A]" />
              <span className="text-xs font-medium text-[#62605A]">Issued</span>
            </div>
            <p className="mt-1 text-sm text-[#151515]">
              {result.timestamp.toLocaleDateString("en-US", {
                year: "numeric", month: "long", day: "numeric",
              })}
            </p>
          </div>
          <div className="rounded-lg border border-[#151515]/5 bg-[#F7F5F0] p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-green-600" />
              <span className="text-xs font-medium text-[#62605A]">On-Chain Status</span>
            </div>
            <p className="mt-1 text-sm font-medium text-green-700">
              Confirmed on Polygon Amoy
            </p>
          </div>
        </div>

        {result.valid && (
          <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="text-sm text-green-800">
              This credential is valid and has not been revoked. The issuer is a verified institution.
            </p>
          </div>
        )}

        <div className="mt-6">
          <a
            href={`${CHAIN_CONFIG.blockExplorerUrl}/address/${result.issuer}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#62605A] hover:text-[#151515]"
          >
            View issuer on Polygonscan <ExternalLink className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
