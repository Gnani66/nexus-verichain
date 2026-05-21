"use client";

import { motion } from "framer-motion";

export default function Architecture() {
  return (
    <section id="architecture" className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]"
        >
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#135E59]">
              Architecture
            </p>
          <h2 className="text-4xl font-bold tracking-tight text-[#151515] sm:text-5xl">
            Issue, anchor, verify — on one stack.
          </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-[#4B4A45]">
            Next.js powers the frontend and verifier routes. FastAPI serves
            credential metadata. Solidity contracts anchor the proof. The
            entire flow fits in a single deploy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
