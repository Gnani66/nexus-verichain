"use client";

import { ShieldCheck, XCircle, ExternalLink } from "lucide-react";

interface VerificationCardProps {
  credentialName?: string;
  candidateName?: string;
  verichainId?: string;
  issuer?: string;
  valid: boolean;
  revoked: boolean;
  onViewBlockchain?: () => void;
  onViewCertificate?: () => void;
}

export default function VerificationCard({
  credentialName, candidateName, verichainId, issuer, valid, revoked,
  onViewBlockchain, onViewCertificate,
}: VerificationCardProps) {
  return (
    <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] overflow-hidden">
      <div className={`p-6 text-center ${valid ? "bg-green-50" : "bg-red-50"}`}>
        {valid ? (
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="size-10 text-green-600" />
            <h2 className="text-xl font-bold text-green-800">Verified Credential</h2>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <XCircle className="size-10 text-red-500" />
            <h2 className="text-xl font-bold text-red-800">{revoked ? "Revoked Credential" : "Invalid Credential"}</h2>
          </div>
        )}
      </div>
      <div className="p-6 space-y-4">
        {candidateName && (
          <div>
            <span className="text-xs font-medium text-[#62605A]">Candidate</span>
            <p className="text-sm font-semibold text-[#151515]">{candidateName}</p>
          </div>
        )}
        {verichainId && (
          <div>
            <span className="text-xs font-medium text-[#62605A]">VCN</span>
            <p className="text-sm font-semibold text-[#135E59]">{verichainId}</p>
          </div>
        )}
        {credentialName && (
          <div>
            <span className="text-xs font-medium text-[#62605A]">Credential</span>
            <p className="text-sm font-semibold text-[#151515]">{credentialName}</p>
          </div>
        )}
        {issuer && (
          <div>
            <span className="text-xs font-medium text-[#62605A]">Issuer</span>
            <p className="text-sm text-[#151515]">{issuer}</p>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${valid ? "text-green-700" : "text-red-600"}`}>
            {valid ? "Blockchain Proof Verified" : "Blockchain Proof Failed"}
          </span>
          <ShieldCheck className={`size-4 ${valid ? "text-green-600" : "text-red-500"}`} />
        </div>
        {(onViewBlockchain || onViewCertificate) && (
          <div className="flex gap-2 pt-2">
            {onViewCertificate && (
              <button onClick={onViewCertificate} className="flex items-center gap-1 rounded-lg bg-[#135E59] px-4 py-2 text-xs font-medium text-white hover:bg-[#0E4E4A]">
                View Certificate <ExternalLink className="size-3" />
              </button>
            )}
            {onViewBlockchain && (
              <button onClick={onViewBlockchain} className="flex items-center gap-1 rounded-lg bg-[#151515] px-4 py-2 text-xs font-medium text-white hover:bg-[#2A2925]">
                View Blockchain <ExternalLink className="size-3" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
