"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "On-chain credential registry",
    status: "Live",
    description: "Stores the proof reference and credential status so verification does not depend on a private database alone.",
  },
  {
    title: "Public verifier route",
    status: "Live",
    description: "A verifier can open a credential link and read issuer, holder, status, and transaction reference.",
  },
  {
    title: "Revocation-ready status model",
    status: "Live",
    description: "The registry model is designed to mark a credential as active or revoked after issuance.",
  },
  {
    title: "QR proof sharing",
    status: "Live",
    description: "Credentials can be converted into a shareable QR route for quick checks during hiring or admission.",
  },
  {
    title: "Wallet-ready architecture",
    status: "Upcoming",
    description: "The frontend and contract layer are prepared for wallet-based issuer and holder actions.",
  },
  {
    title: "Audit trail by transaction hash",
    status: "Live",
    description: "Every verification view can show the chain reference used to validate the credential proof.",
  },
];

export default function Features() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#135E59]">
              Product surface
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#151515] sm:text-4xl">
              Built around proof, not presentation.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-[#4B4A45]">
            Every feature is built for real credential workflows, from issuance
            to on-chain verification.
          </p>
        </motion.div>

        <div className="grid gap-px border border-[#151515]/10 bg-[#151515]/10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="bg-[#FFFEFA] p-6"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-[#151515]">{feature.title}</h3>
                <span
                  className={`shrink-0 px-2.5 py-1 text-xs font-medium ${
                    feature.status === "Live"
                      ? "bg-[#E5F3EA] text-[#17623B]"
                      : "bg-[#ECE8DC] text-[#62605A]"
                  }`}
                >
                  {feature.status}
                </span>
              </div>
              <p className="text-base leading-7 text-[#4B4A45]">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
