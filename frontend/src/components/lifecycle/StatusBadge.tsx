"use client";

import { ShieldCheck, XCircle, Clock, AlertTriangle } from "lucide-react";

interface StatusBadgeProps {
  status: "verified" | "pending" | "revoked" | "expired" | "issued" | "shared";
  size?: "sm" | "md";
}

const config: Record<string, { icon: React.ElementType; label: string; bg: string; text: string }> = {
  verified: { icon: ShieldCheck, label: "Verified", bg: "bg-green-50", text: "text-green-700" },
  issued: { icon: ShieldCheck, label: "Issued", bg: "bg-blue-50", text: "text-blue-700" },
  shared: { icon: Clock, label: "Shared", bg: "bg-purple-50", text: "text-purple-700" },
  pending: { icon: Clock, label: "Pending", bg: "bg-yellow-50", text: "text-yellow-700" },
  revoked: { icon: XCircle, label: "Revoked", bg: "bg-red-50", text: "text-red-600" },
  expired: { icon: AlertTriangle, label: "Expired", bg: "bg-gray-50", text: "text-gray-600" },
};

export default function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const c = config[status] || config.pending;
  const Icon = c.icon;
  const textSize = size === "sm" ? "text-[10px]" : "text-xs";
  const gap = size === "sm" ? "gap-1" : "gap-1.5";
  const px = size === "sm" ? "px-2" : "px-2.5";
  const py = size === "sm" ? "py-0.5" : "py-1";
  const iconSize = size === "sm" ? "size-2.5" : "size-3";

  return (
    <span className={`inline-flex items-center ${gap} rounded-full ${c.bg} ${px} ${py} ${textSize} font-medium ${c.text}`}>
      <Icon className={iconSize} />
      {c.label}
    </span>
  );
}
