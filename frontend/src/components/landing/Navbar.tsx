"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Workflow", href: "#workflow" },
  { label: "Demo", href: "#demo" },
  { label: "Architecture", href: "#architecture" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? "border-[#151515]/10 bg-[#F7F5F0]/90 backdrop-blur"
          : "border-transparent bg-[#F7F5F0]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-baseline gap-2 text-[#151515]">
          <span className="font-semibold tracking-tight">VeriChain Nexus</span>
          <span className="hidden text-xs text-[#62605A] sm:inline">credential proof system</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#4B4A45] transition-colors hover:text-[#151515]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/select-role"
            className="inline-flex h-10 items-center justify-center bg-[#135E59] px-6 text-base font-medium text-white transition-colors hover:bg-[#0E4E4A]"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          className="inline-flex size-9 items-center justify-center border border-[#151515]/15 text-[#151515] md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#151515]/10 bg-[#F7F5F0] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#4B4A45]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="/select-role"
                className="inline-flex h-10 w-full items-center justify-center bg-[#135E59] text-base font-medium text-white"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
