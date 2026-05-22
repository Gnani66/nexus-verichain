"use client";

import { GraduationCap, Wallet, ExternalLink, Share2 } from "lucide-react";

interface IdentityHeaderProps {
  name: string;
  email: string;
  verichainId: string;
  walletAddress: string;
  onShareProfile: () => void;
  onViewBlockchain: () => void;
}

export default function IdentityHeader({
  name, email, verichainId, walletAddress, onShareProfile, onViewBlockchain,
}: IdentityHeaderProps) {
  return (
    <div className="rounded-3xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-[#EFECE3]">
            <GraduationCap className="size-8 text-[#62605A]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#151515]">{name}</h2>
            <p className="text-xs text-[#4B4A45]">{email}</p>
            <p className="mt-0.5 text-xs font-semibold text-[#135E59]">{verichainId}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[#76736B]">
              <Wallet className="size-3" />
              {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : "Not connected"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onShareProfile} className="flex items-center gap-1.5 rounded-lg border border-[#151515]/10 px-3 py-2 text-xs font-medium text-[#62605A] hover:bg-[#F7F5F0]">
            <Share2 className="size-3.5" /> Share Profile
          </button>
          <button onClick={onViewBlockchain} className="flex items-center gap-1.5 rounded-lg bg-[#151515] px-3 py-2 text-xs font-medium text-white hover:bg-[#2A2925]">
            <ExternalLink className="size-3.5" /> Blockchain ID
          </button>
        </div>
      </div>
    </div>
  );
}
