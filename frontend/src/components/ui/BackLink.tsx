"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="mb-8 inline-flex items-center gap-1.5 text-base text-[#4B4A45] transition-colors hover:text-[#151515]"
    >
      <ArrowLeft className="size-4" />
      Back
    </Link>
  );
}
