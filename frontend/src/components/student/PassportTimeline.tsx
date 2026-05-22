"use client";

import { Award, ShieldCheck, Clock } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
}

interface PassportTimelineProps {
  events: TimelineEvent[];
}

export default function PassportTimeline({ events }: PassportTimelineProps) {
  if (events.length === 0) return null;

  return (
    <div className="relative pl-8">
      <div className="absolute left-3.5 top-2 h-[calc(100%-16px)] w-px bg-[#151515]/10" />
      {events.map((ev, i) => (
        <div key={i} className="relative pb-8 last:pb-0">
          <div className="absolute -left-[22px] flex size-7 items-center justify-center rounded-full border-2 border-[#135E59] bg-[#FFFEFA]">
            <div className="size-2 rounded-full bg-[#135E59]" />
          </div>
          <span className="text-[10px] font-semibold tracking-wide text-[#135E59] uppercase">{ev.year}</span>
          <h4 className="mt-0.5 text-sm font-semibold text-[#151515]">{ev.title}</h4>
          <p className="text-xs text-[#76736B]">{ev.subtitle}</p>
        </div>
      ))}
    </div>
  );
}
