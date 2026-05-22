"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";

export default function Hero() {
  return (
    <section id="overview" className="border-b border-[#151515]/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">

        {/* — Copy block — */}
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-4 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-[#135E59]"
          >
            Decentralized credential network
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.06 }}
            className="text-[2.25rem] font-semibold leading-[1.1] tracking-tight text-[#151515] sm:text-[2.75rem] lg:text-[3.25rem]"
          >
            Verify credentials without trusting screenshots or PDFs.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12 }}
            className="mt-5 max-w-xl text-[0.9375rem] leading-[1.75] text-[#4B4A45]"
          >
            VeriChain Nexus lets institutions issue tamper-resistant credentials,
            anchors proof on-chain, and lets employers verify authenticity from a
            public credential link.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.18 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="/select-role"
              className="inline-flex h-10 items-center justify-center bg-[#151515] px-6 text-[0.8125rem] font-medium text-white transition-colors hover:bg-[#2A2925]"
            >
              Get started
              <ArrowRight className="ml-1.5 size-3.5" />
            </a>
            <a
              href="#architecture"
              className="inline-flex h-10 items-center justify-center border border-[#151515]/15 px-6 text-[0.8125rem] font-medium text-[#151515] transition-colors hover:bg-[#EDEAE2]"
            >
              Read architecture
            </a>
          </motion.div>
        </div>

        {/* — Credential card mockup — */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.24 }}
          className="mt-12 max-w-lg border border-[#151515]/12 bg-[#FFFEFA]"
        >
          {/* Card header */}
          <div className="flex items-start justify-between border-b border-[#151515]/10 px-6 py-5">
            <div>
              <p className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-[#76736B]">
                Live proof check
              </p>
              <h2 className="mt-1.5 text-base font-semibold text-[#151515]">
                Bachelor of Computer Science
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 border border-[#17623B]/20 bg-[#E5F3EA] px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#17623B]">
              <CheckCircle2 className="size-3" />
              Verified
            </span>
          </div>

          {/* Credential fields */}
          <dl className="grid grid-cols-2 divide-x divide-y divide-[#151515]/8">
            <div className="px-6 py-4">
              <dt className="text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#76736B]">
                Credential ID
              </dt>
              <dd className="mt-1.5 font-mono text-[0.8125rem] text-[#151515]">
                VCN-2026-0428
              </dd>
            </div>
            <div className="px-6 py-4">
              <dt className="text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#76736B]">
                Issuer
              </dt>
              <dd className="mt-1.5 text-[0.8125rem] text-[#151515]">
                Demo University
              </dd>
            </div>
            <div className="px-6 py-4">
              <dt className="text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#76736B]">
                Holder
              </dt>
              <dd className="mt-1.5 text-[0.8125rem] text-[#151515]">
                Aarav Mehta
              </dd>
            </div>
            <div className="px-6 py-4">
              <dt className="text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#76736B]">
                Revocation
              </dt>
              <dd className="mt-1.5 text-[0.8125rem] text-[#151515]">
                Not revoked
              </dd>
            </div>
          </dl>

          {/* On-chain hash row */}
          <div className="border-t border-[#151515]/8 px-6 py-4">
            <dt className="text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#76736B]">
              On-chain hash
            </dt>
            <div className="mt-2 flex items-center justify-between gap-4">
              <dd className="truncate font-mono text-[0.6875rem] text-[#62605A]">
                0x3a7f29b1c4e8d05f…d3e4f5a6b7c8d9e0f
              </dd>
              <a
                href="#"
                className="inline-flex shrink-0 items-center gap-1 text-[0.6875rem] font-medium text-[#135E59] hover:underline"
              >
                Explorer
                <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
