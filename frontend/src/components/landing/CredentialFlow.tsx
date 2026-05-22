"use client";

import { motion } from "framer-motion";

const steps = [
  {
    actor: "Institution",
    action: "Issue credential",
    detail:
      "The issuer creates metadata, signs the credential, and submits the proof to the registry.",
  },
  {
    actor: "Registry",
    action: "Anchor proof",
    detail:
      "A credential hash, issuer address, status, and timestamp are stored immutably on-chain.",
  },
  {
    actor: "Holder",
    action: "Share link",
    detail:
      "The student shares a public verification URL or QR code instead of a file attachment.",
  },
  {
    actor: "Verifier",
    action: "Check status",
    detail:
      "The employer confirms issuer, integrity, transaction reference, and revocation state.",
  },
];

export default function CredentialFlow() {
  return (
    <section id="workflow" className="border-y border-[#151515]/10 bg-[#EFECE3] py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="mb-8 max-w-xl"
        >
          <p className="mb-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-[#135E59]">
            Workflow
          </p>
          <h2 className="text-[1.5rem] font-semibold tracking-tight text-[#151515] sm:text-[1.75rem]">
            A simple credential path from issuer to verifier.
          </h2>
        </motion.div>

        <div className="border border-[#151515]/12 bg-[#F7F5F0]">
          {steps.map((step, index) => (
            <motion.div
              key={step.actor}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="grid gap-3 border-b border-[#151515]/10 p-5 last:border-b-0 md:grid-cols-[140px_160px_1fr] md:items-start md:gap-6 md:p-6"
            >
              {/* Actor */}
              <div>
                <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#76736B]">
                  {step.actor}
                </p>
              </div>

              {/* Action */}
              <p className="text-[0.8125rem] font-semibold text-[#135E59]">
                {step.action}
              </p>

              {/* Detail */}
              <p className="text-[0.8125rem] leading-6 text-[#4B4A45]">
                {step.detail}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
