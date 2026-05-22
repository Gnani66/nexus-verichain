"use client";

import { ShieldCheck, Share2, Search, XCircle, FileText, ExternalLink } from "lucide-react";

const eventIcons: Record<string, React.ElementType> = {
  ISSUED: FileText,
  SHARED: Share2,
  VERIFIED: Search,
  REVOKED: XCircle,
};

const eventColors: Record<string, { dot: string; line: string; bg: string; icon: string }> = {
  ISSUED: { dot: "bg-blue-500", line: "bg-blue-200", bg: "bg-blue-50", icon: "text-blue-600" },
  SHARED: { dot: "bg-purple-500", line: "bg-purple-200", bg: "bg-purple-50", icon: "text-purple-600" },
  VERIFIED: { dot: "bg-green-500", line: "bg-green-200", bg: "bg-green-50", icon: "text-green-600" },
  REVOKED: { dot: "bg-red-500", line: "bg-red-200", bg: "bg-red-50", icon: "text-red-600" },
};

interface EventCardProps {
  type: string;
  details: string;
  actor: string;
  txHash?: string;
  timestamp: string;
  isLast?: boolean;
}

export default function EventCard({ type, details, actor, txHash, timestamp, isLast }: EventCardProps) {
  const Icon = eventIcons[type] || ShieldCheck;
  const colors = eventColors[type] || eventColors.VERIFIED;
  const date = new Date(timestamp);
  const formatted = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const time = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={`flex size-8 items-center justify-center rounded-full ${colors.bg} ${colors.icon}`}>
          <Icon className="size-4" />
        </div>
        {!isLast && <div className={`mt-1 w-0.5 flex-1 ${colors.line}`} />}
      </div>
      <div className={`mb-6 flex-1 rounded-lg border border-[#151515]/5 ${colors.bg}/50 p-4`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-[#151515]">{type}</p>
            <p className="mt-0.5 text-xs text-[#4B4A45]">{details}</p>
          </div>
          <span className="shrink-0 text-right text-[10px] text-[#76736B]">
            {formatted}<br />{time}
          </span>
        </div>
        {actor && (
          <p className="mt-2 text-[10px] text-[#76736B]">
            Actor: {actor.length > 20 ? `${actor.slice(0, 6)}...${actor.slice(-4)}` : actor}
          </p>
        )}
        {txHash && (
          <a
            href={`https://amoy.polygonscan.com/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#135E59] hover:underline"
          >
            <ExternalLink className="size-3" /> View transaction
          </a>
        )}
      </div>
    </div>
  );
}
