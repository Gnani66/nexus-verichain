import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AuthHero from "@/src/components/auth/AuthHero";
import WalletCard from "@/src/components/auth/WalletCard";

export default async function LoginPage(props: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await props.searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-5 py-20">
      <div className="w-full max-w-4xl">
        <Link
          href="/select-role"
          className="mb-8 inline-flex items-center gap-1.5 text-base text-[#4B4A45] transition-colors hover:text-[#151515]"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <div className="rounded-3xl border border-[#151515]/10 bg-[#FFFEFA] p-10 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AuthHero />
            <WalletCard role={role || "student"} />
          </div>
        </div>
      </div>
    </div>
  );
}
