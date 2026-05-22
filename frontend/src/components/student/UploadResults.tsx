"use client";

import { CheckCircle, Users, UserPlus, UserCheck } from "lucide-react";

interface UploadResultsProps {
  total: number;
  created: number;
  existing: number;
}

export default function UploadResults({
  total,
  created,
  existing,
}: UploadResultsProps) {
  const createdPct = total > 0 ? Math.round((created / total) * 100) : 0;
  const existingPct = total > 0 ? Math.round((existing / total) * 100) : 0;

  return (
    <div className="border border-[#151515]/10 bg-[#FFFEFA] p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-[#E5F3EA]">
          <CheckCircle className="size-5 text-[#17623B]" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[#151515]">
            Upload Complete
          </h3>
          <p className="text-sm text-[#4B4A45]">
            {total} student{total !== 1 ? "s" : ""} processed
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-[#151515]/10 bg-[#F7F5F0] p-4">
          <Users className="size-5 text-[#62605A]" />
          <p className="mt-2 text-2xl font-bold text-[#151515]">{total}</p>
          <p className="text-xs text-[#62605A]">Total Students</p>
        </div>
        <div className="border border-[#151515]/10 bg-[#F7F5F0] p-4">
          <UserPlus className="size-5 text-[#17623B]" />
          <p className="mt-2 text-2xl font-bold text-[#17623B]">{created}</p>
          <p className="text-xs text-[#62605A]">Created Users</p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#E5F3EA]">
            <div
              className="h-1.5 rounded-full bg-[#17623B] transition-all"
              style={{ width: `${createdPct}%` }}
            />
          </div>
        </div>
        <div className="border border-[#151515]/10 bg-[#F7F5F0] p-4">
          <UserCheck className="size-5 text-[#8B6F00]" />
          <p className="mt-2 text-2xl font-bold text-[#8B6F00]">{existing}</p>
          <p className="text-xs text-[#62605A]">Existing Users</p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#FFF3D6]">
            <div
              className="h-1.5 rounded-full bg-[#8B6F00] transition-all"
              style={{ width: `${existingPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
