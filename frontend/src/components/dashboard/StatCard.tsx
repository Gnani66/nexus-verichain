import type { ReactNode } from "react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  change,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  change?: string;
}) {
  return (
    <div className="border border-[#151515]/10 bg-[#FFFEFA] p-6">
      <div className="flex items-center justify-between">
        <div className="rounded-lg border border-[#151515]/10 bg-[#EFECE3] p-2">
          <Icon className="size-4 text-[#135E59]" />
        </div>
        {change && (
          <span className="text-xs font-medium text-[#17623B]">{change}</span>
        )}
      </div>
      <p className="mt-4 text-2xl font-bold text-[#151515]">{value}</p>
      <p className="mt-1 text-sm text-[#4B4A45]">{label}</p>
    </div>
  );
}
