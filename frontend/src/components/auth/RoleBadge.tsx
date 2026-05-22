"use client";

import { GraduationCap, Building2, Briefcase, ShieldCheck } from "lucide-react";

const roleConfig: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; label: string }
> = {
  student: { icon: GraduationCap, label: "Student" },
  institution: { icon: Building2, label: "Institution" },
  employer: { icon: Briefcase, label: "Employer" },
  admin: { icon: ShieldCheck, label: "Admin" },
};

export default function RoleBadge({ role }: { role: string }) {
  const config = roleConfig[role] || roleConfig.student;
  const Icon = config.icon;

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F3EA] px-4 py-1.5 text-sm font-medium text-[#17623B]">
      <Icon className="size-4" />
      {config.label}
    </div>
  );
}
