"use client";

import { Loader2, Inbox } from "lucide-react";
import EventCard from "./EventCard";

interface AuditEvent {
  id: string;
  credential_id: string;
  event_type: string;
  actor: string;
  details: string;
  tx_hash: string;
  created_at: string;
}

interface TimelineProps {
  events: AuditEvent[];
  loading?: boolean;
  emptyMessage?: string;
}

export default function Timeline({ events, loading, emptyMessage }: TimelineProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="size-6 animate-spin text-[#62605A]" />
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#151515]/10 bg-[#FFFEFA] py-16">
        <Inbox className="size-10 text-[#c4c2b9]" />
        <p className="mt-4 text-sm text-[#76736B]">{emptyMessage || "No events recorded yet"}</p>
      </div>
    );
  }

  return (
    <div className="py-4">
      {events.map((event, idx) => (
        <EventCard
          key={event.id || idx}
          type={event.event_type}
          details={event.details}
          actor={event.actor}
          txHash={event.tx_hash}
          timestamp={event.created_at}
          isLast={idx === events.length - 1}
        />
      ))}
    </div>
  );
}
