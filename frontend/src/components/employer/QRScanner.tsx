"use client";

import { useState } from "react";
import { QrCode, X } from "lucide-react";

interface QRScannerProps {
  onScan: (token: string) => void;
}

export default function QRScanner({ onScan }: QRScannerProps) {
  const [open, setOpen] = useState(false);

  const handleScan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setOpen(false);
      if (typeof reader.result === "string") {
        const match = reader.result.match(/share\/([a-f0-9-]+)/i);
        if (match) onScan(match[1]);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-[#151515]/10 px-5 py-2.5 text-sm font-medium text-[#151515] hover:bg-[#F7F5F0]">
        <QrCode className="size-4" /> Scan QR
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="rounded-2xl bg-[#FFFEFA] p-6 shadow-xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#151515]">Scan QR Code</h3>
              <button onClick={() => setOpen(false)} className="text-[#62605A] hover:text-[#151515]"><X className="size-5" /></button>
            </div>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#151515]/20 bg-[#F7F5F0] p-8 text-center hover:border-[#135E59]">
              <QrCode className="size-12 text-[#62605A]" />
              <p className="mt-3 text-sm font-medium text-[#151515]">Upload QR image</p>
              <p className="mt-1 text-xs text-[#76736B]">The scanner will extract the share token</p>
              <input type="file" accept="image/*" className="hidden" onChange={handleScan} />
            </label>
          </div>
        </div>
      )}
    </>
  );
}
