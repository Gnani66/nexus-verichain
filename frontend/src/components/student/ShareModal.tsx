"use client";

import { useState } from "react";
import { X, Copy, Check, Clock } from "lucide-react";
import QRGenerator from "./QRGenerator";
import apiClient from "@/lib/api";

interface ShareModalProps {
  credentialId: string;
  credentialName: string;
  open: boolean;
  onClose: () => void;
}

type ExpiryOption = { label: string; hours: number };

const EXPIRY_OPTIONS: ExpiryOption[] = [
  { label: "24 hours", hours: 24 },
  { label: "3 days", hours: 72 },
  { label: "7 days", hours: 168 },
];

export default function ShareModal({ credentialId, credentialName, open, onClose }: ShareModalProps) {
  const [expiry, setExpiry] = useState(24);
  const [shareLink, setShareLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const generateLink = async () => {
    setLoading(true); setError(""); setCopied(false);
    try {
      const { data } = await apiClient.post("/share/create", {
        credential_id: credentialId,
        expires_in_hours: expiry,
      });
      setShareLink(data.link);
    } catch {
      setError("Failed to create share link");
    } finally {
      setLoading(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /**/
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6 shadow-xl">
        <button onClick={onClose} className="absolute right-4 top-4 text-[#62605A] hover:text-[#151515]">
          <X className="size-5" />
        </button>

        <h3 className="text-lg font-semibold text-[#151515]">Share Credential</h3>
        <p className="mt-1 text-sm text-[#4B4A45]">{credentialName}</p>

        <div className="mt-5">
          <label className="text-xs font-medium text-[#62605A]">Link Expiry</label>
          <div className="mt-1.5 flex gap-2">
            {EXPIRY_OPTIONS.map((opt) => (
              <button
                key={opt.hours}
                onClick={() => setExpiry(opt.hours)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  expiry === opt.hours
                    ? "border-[#135E59] bg-[#135E59]/10 text-[#135E59]"
                    : "border-[#151515]/10 text-[#62605A] hover:border-[#151515]/30"
                }`}
              >
                <Clock className="size-3" /> {opt.label}
              </button>
            ))}
          </div>
        </div>

        {!shareLink ? (
          <button
            onClick={generateLink}
            disabled={loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925] disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Share Link"}
          </button>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-2 rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-3 py-2">
              <input readOnly value={shareLink} className="min-w-0 flex-1 bg-transparent text-xs text-[#151515] outline-none" />
              <button onClick={copyLink} className="shrink-0 text-[#62605A] hover:text-[#151515]">
                {copied ? <Check className="size-4 text-green-600" /> : <Copy className="size-4" />}
              </button>
            </div>
            <QRGenerator value={shareLink} />
            <p className="text-center text-[10px] text-[#76736B]">Scan QR to verify credential</p>
            <button
              onClick={generateLink}
              className="w-full rounded-lg border border-[#151515]/10 px-4 py-2 text-xs font-medium text-[#62605A] hover:bg-[#F7F5F0]"
            >
              Regenerate Link
            </button>
          </div>
        )}

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
      </div>
    </div>
  );
}
