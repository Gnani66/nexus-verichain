"use client";

import { ShieldCheck, XCircle } from "lucide-react";

interface VerificationStatusProps {
  valid: boolean;
  revoked?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function VerificationStatus({ valid, revoked, size = "md" }: VerificationStatusProps) {
  const sizeMap = { sm: "text-xs px-2 py-0.5", md: "text-sm px-3 py-1", lg: "text-base px-4 py-1.5" };
  if (valid) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-green-50 font-medium text-green-700 ${sizeMap[size]}`}>
        <ShieldCheck className={size === "sm" ? "size-3" : "size-4"} /> Verified
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-red-50 font-medium text-red-600 ${sizeMap[size]}`}>
      <XCircle className={size === "sm" ? "size-3" : "size-4"} /> {revoked ? "Revoked" : "Invalid"}
    </span>
  );
}
