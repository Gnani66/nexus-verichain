"use client";

import { motion } from "framer-motion";

const steps = [
  {
    actor: "Institution",
    action: "Issue credential",
    detail: "The issuer creates metadata, signs the credential, and submits the proof to the registry.",
  },
  {
    actor: "Registry",
    action: "Anchor proof",
    detail: "A credential hash, issuer address, status, and timestamp are stored for verification.",
  },
  {
    actor: "Holder",
    action: "Share link",
    detail: "The student shares a public verification URL or QR code instead of a file attachment.",
  },
  {
    actor: "Verifier",
    action: "Check status",
    detail: "The employer confirms issuer, integrity, transaction reference, and revocation state.",
  },
];

export default function CredentialFlow() {
  return (
    <section id="workflow" className="border-y border-[#151515]/10 bg-[#EFECE3] py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#135E59]">
            Workflow
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#151515] sm:text-4xl">
            A simple credential path from issuer to verifier.
          </h2>
        </motion.div>

        <div className="border border-[#151515]/12 bg-[#F7F5F0]">
          {steps.map((step, index) => (
            <motion.div
              key={step.actor}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="grid gap-4 border-b border-[#151515]/10 p-5 last:border-b-0 md:grid-cols-[90px_180px_1fr] md:items-start md:p-6"
            >
              <p className="font-mono text-lg text-[#76736B]">0{index + 1}</p>
              <div>
                <h3 className="text-xl font-semibold text-[#151515]">{step.actor}</h3>
                <p className="mt-1 text-lg text-[#135E59]">{step.action}</p>
              </div>
              <p className="max-w-3xl text-lg leading-8 text-[#4B4A45]">{step.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
