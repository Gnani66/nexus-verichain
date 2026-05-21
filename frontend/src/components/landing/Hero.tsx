"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Fingerprint } from "lucide-react";

const proofSteps = ["Issue", "Hash", "Share", "Verify"];

export default function Hero() {
  return (
    <section id="overview" className="border-b border-[#151515]/10">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 text-base font-medium uppercase tracking-[0.2em] text-[#135E59]"
          >
            Decentralized credential network
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="max-w-4xl text-5xl font-bold leading-[1.02] tracking-tight text-[#151515] sm:text-7xl lg:text-8xl"
          >
            Verify credentials without trusting screenshots or PDFs.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-7 max-w-2xl text-2xl leading-9 text-[#4B4A45]"
          >
            VeriChain Nexus lets institutions issue tamper-resistant
            credentials, anchors proof on-chain, and lets employers verify
            authenticity from a public credential link.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="/select-role"
              className="inline-flex h-14 items-center justify-center bg-[#151515] px-8 text-lg font-medium text-white transition-colors hover:bg-[#2A2925]"
            >
              Get Started
              <ArrowRight className="ml-2 size-5" />
            </a>
            <a
              href="#architecture"
              className="inline-flex h-14 items-center justify-center border border-[#151515]/15 px-8 text-lg font-medium text-[#151515] transition-colors hover:bg-[#EDEAE2]"
            >
              Read architecture
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-16 max-w-5xl border border-[#151515]/12 bg-[#FFFEFA]"
        >
          <div className="grid gap-px bg-[#151515]/10 md:grid-cols-[1.05fr_1fr]">
            <div className="bg-[#FFFEFA] p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#151515]/10 pb-4">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#62605A]">
                    Live proof check
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-[#151515]">
                    Bachelor of Computer Science
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-[#E5F3EA] px-2.5 py-1 text-xs font-medium text-[#17623B]">
                  <Check className="size-3.5" />
                  Verified
                </span>
              </div>

              <dl className="grid gap-4 text-base sm:grid-cols-2">
                <div>
                  <dt className="text-sm uppercase tracking-[0.14em] text-[#76736B]">Credential ID</dt>
                  <dd className="mt-1 font-mono text-[#151515]">VCN-2026-0428</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-[0.14em] text-[#76736B]">Issuer</dt>
                  <dd className="mt-1 text-[#151515]">Demo University</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-[0.14em] text-[#76736B]">Holder</dt>
                  <dd className="mt-1 text-[#151515]">Aarav Mehta</dd>
                </div>
                <div>
                  <dt className="text-sm uppercase tracking-[0.14em] text-[#76736B]">Revocation</dt>
                  <dd className="mt-1 text-[#151515]">Not revoked</dd>
                </div>
              </dl>
            </div>

            <div className="bg-[#FAF8F2] p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <Fingerprint className="size-6 text-[#135E59]" />
                <div>
                  <p className="text-lg font-medium text-[#151515]">On-chain proof path</p>
                  <p className="text-base text-[#62605A]">Credential metadata never depends on a screenshot.</p>
                </div>
              </div>

              <div className="mt-7">
                <div className="relative h-1 bg-[#DDD8CC]">
                  <motion.div
                    className="absolute left-0 top-0 h-1 bg-[#135E59]"
                    animate={{ width: ["0%", "100%", "100%"] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {proofSteps.map((step, index) => (
                    <div key={step}>
                      <div className="mb-2 h-2 border-l border-[#151515]/20" />
                      <p className="text-base font-medium text-[#151515]">{step}</p>
                      <p className="text-sm text-[#76736B]">0{index + 1}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
