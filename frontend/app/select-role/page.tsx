"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import RoleGrid from "@/src/components/role/RoleGrid";

export default function SelectRole() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#151515]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-1.5 text-base text-[#4B4A45] transition-colors hover:text-[#151515]"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <div className="max-w-2xl">
          <p className="text-base font-medium uppercase tracking-[0.16em] text-[#135E59]">
            Choose identity
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#151515] sm:text-5xl">
            Choose your role
          </h1>
          <p className="mt-4 text-lg text-[#4B4A45]">
            Access your decentralized credential ecosystem
          </p>
        </div>

        <RoleGrid />
      </div>
    </div>
  );
}
