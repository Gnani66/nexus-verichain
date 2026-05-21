"use client";

import { motion } from "framer-motion";

const problems = [
  ["01", "PDFs are easy to forge", "A screenshot or edited file gives employers no reliable proof that a credential is real."],
  ["02", "Manual checks are slow", "Institutions still answer verification requests through email, forms, and repeated admin work."],
  ["03", "Students lack portability", "A credential should move with the holder instead of staying trapped in one portal."],
  ["04", "Employers need proof fast", "Hiring teams need to verify issuer, status, and revocation without waiting for a manual response."],
];

export default function Problem() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]"
        >
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#135E59]">
              Why it matters
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#151515] sm:text-4xl">
              Credentials should be verifiable at the moment they are shared.
            </h2>
          </div>

          <div className="grid border border-[#151515]/10 bg-[#FFFEFA] sm:grid-cols-2">
            {problems.map(([number, title, description]) => (
              <div key={title} className="border-b border-[#151515]/10 p-6 last:border-b-0 sm:border-r sm:last:border-r-0 sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0">
                <p className="mb-5 font-mono text-sm text-[#76736B]">{number}</p>
                <h3 className="text-xl font-semibold text-[#151515]">{title}</h3>
                <p className="mt-2 text-lg leading-8 text-[#4B4A45]">{description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
