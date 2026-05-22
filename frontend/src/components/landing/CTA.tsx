"use client";

import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="border-t border-[#151515]/10 bg-[#151515] py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#9DD2C8]">
            Start building
          </p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Join the credential network.
          </h2>
          <p className="mt-4 text-lg leading-7 text-white/70">
            Choose your role and start issuing, sharing, or verifying
            credentials on-chain in minutes.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/select-role"
            className="inline-flex h-12 items-center justify-center bg-white px-7 text-base font-medium text-[#151515] transition-colors hover:bg-[#EFECE3]"
          >
            Get Started
            <ArrowRight className="ml-2 size-4" />
          </a>
          <a
            href="#architecture"
            className="inline-flex h-12 items-center justify-center border border-white/20 px-6 text-base font-medium text-white transition-colors hover:bg-white/10"
          >
            Read architecture
          </a>
        </div>
      </div>
    </section>
  );
}
