"use client";

import { useState } from "react";
import { X, AlertTriangle, Loader2 } from "lucide-react";

const REASONS = ["Student disqualified", "Incorrect issue", "Duplicate", "Custom"];

interface RevokeModalProps {
  credentialId: string;
  credentialName: string;
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export default function RevokeModal({ credentialId, credentialName, open, onClose, onConfirm }: RevokeModalProps) {
  const [reason, setReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [revoking, setRevoking] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleConfirm = async () => {
    const finalReason = reason === "Custom" ? customReason : reason;
    if (!finalReason) { setError("Please select or enter a reason"); return; }
    setRevoking(true); setError("");
    try {
      await onConfirm(finalReason);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Revocation failed");
    } finally {
      setRevoking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6 shadow-xl">
        <button onClick={onClose} className="absolute right-4 top-4 text-[#62605A] hover:text-[#151515]">
          <X className="size-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-red-50">
            <AlertTriangle className="size-5 text-red-500" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#151515]">Revoke Credential</h3>
            <p className="text-sm text-[#4B4A45]">{credentialName}</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-[#4B4A45]">
          This will revoke the credential on-chain and notify all parties. This action cannot be undone.
        </p>

        <div className="mt-5 space-y-2">
          <label className="text-xs font-medium text-[#62605A]">Reason for Revocation</label>
          {REASONS.map((r) => (
            <button
              key={r}
              onClick={() => { setReason(r); setCustomReason(""); setError(""); }}
              className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                reason === r
                  ? "border-red-300 bg-red-50 text-red-700"
                  : "border-[#151515]/10 text-[#151515] hover:bg-[#F7F5F0]"
              }`}
            >
              <div className={`size-4 rounded-full border-2 ${reason === r ? "border-red-500 bg-red-500" : "border-[#62605A]"}`} />
              {r}
            </button>
          ))}
          {reason === "Custom" && (
            <input
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              placeholder="Enter custom reason..."
              className="mt-2 w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-3 py-2 text-sm outline-none focus:border-[#151515]/30"
            />
          )}
        </div>

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

        <div className="mt-6 flex gap-3">
          <button onClick={onClose} disabled={revoking}
            className="flex-1 rounded-lg border border-[#151515]/10 px-4 py-2.5 text-sm font-medium text-[#151515] hover:bg-[#F7F5F0] disabled:opacity-50">
            Cancel
          </button>
          <button onClick={handleConfirm} disabled={revoking || !reason}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50">
            {revoking ? <Loader2 className="size-4 animate-spin" /> : <AlertTriangle className="size-4" />}
            {revoking ? "Revoking..." : "Confirm Revoke"}
          </button>
        </div>
      </div>
    </div>
  );
}
