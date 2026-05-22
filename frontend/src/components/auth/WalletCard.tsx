"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Building2, Briefcase, ShieldCheck, GraduationCap, ArrowRight } from "lucide-react";
import RoleBadge from "./RoleBadge";

const roleConfig: Record<string, { title: string; description: string; action: string; href: string }> = {
  institution: {
    title: "Register Your Institution",
    description: "Complete verification to start issuing blockchain credentials.",
    action: "Begin Registration",
    href: "/dashboard/institution/onboarding",
  },
  employer: {
    title: "Verify Credentials",
    description: "Verify candidate credentials instantly on-chain.",
    action: "Go to Verification",
    href: "/dashboard/employer",
  },
  student: {
    title: "Student Dashboard",
    description: "View and manage your blockchain credentials.",
    action: "Sign In",
    href: "/login?role=student",
  },
  admin: {
    title: "Admin Panel",
    description: "Manage issuers and platform operations.",
    action: "Go to Admin",
    href: "/dashboard/admin/pending",
  },
};

const roleIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  institution: Building2,
  employer: Briefcase,
  student: GraduationCap,
  admin: ShieldCheck,
};

export default function WalletCard({ role }: { role: string }) {
  const router = useRouter();
  const config = roleConfig[role] || roleConfig.student;
  const Icon = roleIcons[role] || GraduationCap;

  const handleProceed = () => {
    router.push(config.href);
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#62605A]">
          Logging in as
        </p>
        <div className="mt-3">
          <RoleBadge role={role} />
        </div>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#EFECE3]">
          <Icon className="size-8 text-[#62605A]" />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-[#151515]">
          {config.title}
        </h2>
        <p className="mt-2 text-sm text-[#4B4A45]">
          {config.description}
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleProceed}
        className="mt-8 flex w-full items-center justify-center gap-2 bg-[#151515] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2925]"
      >
        {config.action} <ArrowRight className="size-4" />
      </motion.button>

      {role === "institution" && (
        <p className="mt-4 text-center text-xs text-[#76736B]">
          Already registered?{" "}
          <button
            onClick={() => router.push("/dashboard/institution")}
            className="text-[#135E59] underline underline-offset-2 hover:text-[#0E4E4A]"
          >
            Go to Dashboard
          </button>
        </p>
      )}

      <p className="mt-6 text-xs leading-5 text-[#76736B]">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}
