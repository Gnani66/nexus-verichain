"use client";

import { useEffect, useState } from "react";
import { Clock, Users, UserPlus, UserCheck, Loader2 } from "lucide-react";
import apiClient from "@/lib/api";

interface UploadLog {
  id: string;
  total_students: number;
  created_users: number;
  existing_users: number;
  created_at: string;
}

export default function UploadHistoryPage() {
  const [logs, setLogs] = useState<UploadLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get("/student/upload-logs")
      .then(({ data }) => setLogs(data.data ?? []))
      .catch(() => setLogs([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-[#62605A]" />
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#EFECE3]">
          <Clock className="size-8 text-[#62605A]" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-[#151515]">
          No uploads yet
        </h3>
        <p className="mt-2 text-sm text-[#4B4A45]">
          Upload a student CSV to see history here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">Upload History</h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Records of all student CSV uploads.
      </p>

      <div className="mt-8 space-y-4">
        {logs.map((log) => (
          <div
            key={log.id}
            className="border border-[#151515]/10 bg-[#FFFEFA] p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-[#62605A]">
                <Clock className="size-4" />
                {new Date(log.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E5F3EA] px-2.5 py-0.5 text-xs font-medium text-[#17623B]">
                <Users className="size-3" />
                {log.total_students} students
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <UserPlus className="size-4 text-[#17623B]" />
                <span className="text-[#4B4A45]">Created:</span>
                <span className="font-semibold text-[#151515]">
                  {log.created_users}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <UserCheck className="size-4 text-[#8B6F00]" />
                <span className="text-[#4B4A45]">Existing:</span>
                <span className="font-semibold text-[#151515]">
                  {log.existing_users}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
