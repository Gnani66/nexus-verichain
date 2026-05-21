"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Role } from "@/src/constants/roles";

export default function RoleCard({ role, index }: { role: Role; index: number }) {
  const Icon = role.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link href={role.route}>
        <div className="group cursor-pointer border border-[#151515]/10 bg-[#FFFEFA] p-7 transition-colors hover:border-[#135E59]/40 hover:bg-[#F2EFE6]">
          <div className="mb-5 inline-flex border border-[#151515]/10 bg-[#EFECE3] p-2.5">
            <Icon className="size-5 text-[#135E59]" />
          </div>

          <h3 className="text-xl font-semibold text-[#151515]">{role.title}</h3>

          <p className="mt-1.5 text-base leading-7 text-[#4B4A45]">{role.description}</p>

          <div className="mt-5 flex items-center gap-1 text-base font-medium text-[#135E59] opacity-0 transition-all group-hover:opacity-100">
            Get started
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
