"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const roles = [
  {
    title: "Issuer",
    description: "Create a credential and submit proof to the registry.",
    label: "Live",
    href: "/issuer",
  },
  {
    title: "Student",
    description: "Open the credential view and share a proof link.",
    label: "Live",
    href: "/student",
  },
  {
    title: "Verifier",
    description: "Check authenticity, status, issuer, and transaction reference.",
    label: "Live",
    href: "/verify",
  },
  {
    title: "Admin",
    description: "Manage trusted issuers and revocation policies.",
    label: "Upcoming",
    href: "#architecture",
  },
];

export default function DemoRoles() {
  return (
    <section id="demo" className="border-y border-[#151515]/10 bg-[#FFFEFA] py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#135E59]">
            Demo
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#151515] sm:text-5xl">
            Four roles, one credential network.
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {roles.map((role, index) => (
            <motion.a
              key={role.title}
              href={role.href}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group grid gap-4 border border-[#151515]/10 bg-[#F7F5F0] p-6 transition-colors hover:border-[#135E59]/40 hover:bg-[#F2EFE6] sm:grid-cols-[140px_1fr_auto] sm:items-center"
            >
              <div>
                <h3 className="text-xl font-semibold text-[#151515]">{role.title}</h3>
                <span
                  className={`mt-2 inline-flex px-2.5 py-1 text-xs font-medium ${
                    role.label === "Live"
                      ? "bg-[#E5F3EA] text-[#17623B]"
                      : "bg-[#ECE8DC] text-[#62605A]"
                  }`}
                >
                  {role.label}
                </span>
              </div>
              <p className="text-base leading-7 text-[#4B4A45]">{role.description}</p>
              <ArrowRight className="size-4 text-[#76736B] transition-transform group-hover:translate-x-1 group-hover:text-[#135E59]" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
