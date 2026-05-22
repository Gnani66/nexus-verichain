import { Suspense } from "react";
import LoginPageClient from "./LoginPageClient";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#F7F5F0]"><div className="animate-pulse text-sm text-[#62605A]">Loading...</div></div>}>
      <LoginPageClient />
    </Suspense>
  );
}
