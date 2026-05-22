"use client";

import { QRCodeCanvas } from "qrcode.react";

interface QRGeneratorProps {
  value: string;
  size?: number;
}

export default function QRGenerator({ value, size = 180 }: QRGeneratorProps) {
  return (
    <div className="flex items-center justify-center rounded-xl bg-white p-4">
      <QRCodeCanvas value={value} size={size} level="M" />
    </div>
  );
}
