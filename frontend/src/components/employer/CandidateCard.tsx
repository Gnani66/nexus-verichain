"use client";

import { Award, ExternalLink, Trash2, ShieldCheck } from "lucide-react";

interface CandidateCardProps {
  id: string;
  name?: string;
  credentialCount?: number;
  credentials?: string;
  verified?: boolean;
  onView: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function CandidateCard({
  id, name, credentialCount, credentials, verified, onView, onRemove,
}: CandidateCardProps) {
  return (
    <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-5 transition-all hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-base font-semibold text-[#151515]">{name || "Candidate"}</h4>
          <p className="mt-0.5 text-xs text-[#76736B]">{credentials || `${credentialCount ?? 0} credentials`}</p>
        </div>
        {verified !== false && (
          <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-medium text-green-700">
            <ShieldCheck className="size-3" /> Verified
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <button onClick={() => onView(id)}
          className="flex items-center gap-1 rounded-lg bg-[#F7F5F0] px-3 py-1.5 text-xs font-medium text-[#62605A] hover:bg-[#EDEAE2]">
          <Award className="size-3" /> View Credentials
        </button>
        <button onClick={() => onRemove(id)}
          className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100">
          <Trash2 className="size-3" /> Remove
        </button>
      </div>
    </div>
  );
}
