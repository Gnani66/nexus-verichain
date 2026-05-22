"use client";

import { ShieldCheck, Clock, Award } from "lucide-react";
import VerificationStatus from "./VerificationStatus";

interface LogEntry {
  id: string;
  credential_id?: string;
  created_at?: string;
  status?: string;
}

interface VerificationTimelineProps {
  logs: LogEntry[];
}

export default function VerificationTimeline({ logs }: VerificationTimelineProps) {
  if (logs.length === 0) return <p className="py-8 text-center text-sm text-[#76736B]">No verification logs yet.</p>;
  return (
    <div className="relative pl-8 space-y-0">
      <div className="absolute left-3.5 top-2 h-[calc(100%-16px)] w-px bg-[#151515]/10" />
      {logs.map((log, i) => (
        <div key={log.id || i} className="relative pb-6 last:pb-0">
          <div className="absolute -left-[22px] flex size-7 items-center justify-center rounded-full border-2 border-[#135E59] bg-[#FFFEFA]">
            <ShieldCheck className="size-3.5 text-[#135E59]" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#151515]">{log.credential_id || "Credential"}</p>
              {log.created_at && (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#76736B]">
                  <Clock className="size-3" /> {new Date(log.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              )}
            </div>
            <VerificationStatus valid={log.status !== "failed"} size="sm" />
          </div>
        </div>
      ))}
    </div>
  );
}
