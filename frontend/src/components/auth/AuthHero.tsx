"use client";

import { Check } from "lucide-react";

const benefits = [
  "Own your credentials",
  "Share selectively",
  "Verify instantly",
];

export default function AuthHero() {
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#151515]/10 bg-[#EFECE3] px-4 py-1.5 text-sm text-[#4B4A45]">
        <span className="size-1.5 rounded-full bg-[#135E59]" />
        Decentralized Identity Network
      </div>

      <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight text-[#151515] sm:text-5xl">
        Access your credential ecosystem
      </h1>

      <p className="mt-5 text-base leading-7 text-[#4B4A45]">
        Securely connect and manage verifiable credentials with blockchain
        identity.
      </p>

      <ul className="mt-8 space-y-3">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-3 text-base text-[#4B4A45]">
            <span className="inline-flex rounded-full bg-[#E5F3EA] p-1">
              <Check className="size-3.5 text-[#17623B]" />
            </span>
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
}
