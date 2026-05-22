"use client";

import { useSearchParams } from "next/navigation";
import AuthHero from "@/src/components/auth/AuthHero";
import WalletCard from "@/src/components/auth/WalletCard";
import StudentLoginForm from "@/src/components/auth/StudentLoginForm";
import BackLink from "@/src/components/ui/BackLink";
import { AuthProvider } from "@/src/context/AuthContext";

export default function LoginPageClient() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "student";
  const isStudent = role === "student";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-5 py-20">
      <div className="w-full max-w-4xl">
        <BackLink href="/select-role" />
        <div className="rounded-3xl border border-[#151515]/10 bg-[#FFFEFA] p-10 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AuthHero />
            {isStudent ? (
              <AuthProvider>
                <StudentLoginForm />
              </AuthProvider>
            ) : (
              <WalletCard role={role} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
