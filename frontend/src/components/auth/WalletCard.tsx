"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Wallet } from "lucide-react";
import { SiWalletconnect } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";
import RoleBadge from "./RoleBadge";

const wallets = [
  { icon: Wallet, label: "Connect MetaMask", iconClass: "text-orange-500" },
  { icon: FcGoogle, label: "Continue with Google", iconClass: "" },
  { icon: SiWalletconnect, label: "WalletConnect", iconClass: "text-[#135E59]" },
];

export default function WalletCard({ role }: { role: string }) {
  const router = useRouter();

  const handleConnect = () => {
    router.push(`/dashboard/${role}`);
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#62605A]">
          Logging in as
        </p>
        <div className="mt-3">
          <RoleBadge role={role} />
        </div>
      </div>

      <h2 className="text-xl font-semibold text-[#151515]">Connect Wallet</h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Pick your connection method
      </p>

      <div className="mt-6 space-y-3">
        {wallets.map((wallet) => {
          const Icon = wallet.icon;
          return (
            <motion.button
              key={wallet.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleConnect}
              className="flex w-full items-center gap-4 border border-[#151515]/10 bg-[#F7F5F0] px-5 py-3.5 text-left text-sm font-medium text-[#151515] transition-colors hover:bg-[#EDEAE2]"
            >
              <Icon className={`size-5 shrink-0 ${wallet.iconClass}`} />
              {wallet.label}
            </motion.button>
          );
        })}
      </div>

      <p className="mt-6 text-xs leading-5 text-[#76736B]">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleConnect}
        className="mt-6 flex w-full items-center justify-center bg-[#151515] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2925]"
      >
        Continue to Dashboard
      </motion.button>
    </div>
  );
}
