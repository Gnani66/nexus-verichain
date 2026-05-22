"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import DashboardShell from "@/src/components/dashboard/DashboardShell";
import { AuthProvider, useAuth } from "@/src/context/AuthContext";

function AuthGuard({ children, role }: { children: React.ReactNode; role: string }) {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (role === "student" && !loading && !isAuthenticated) {
      router.replace("/login?role=student");
    }
  }, [role, loading, isAuthenticated, router]);

  if (role === "student" && loading) {
    return <div className="flex h-screen items-center justify-center"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;
  }

  if (role === "student" && !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const role = segments[1] || "student";

  return (
    <AuthProvider>
      <AuthGuard role={role}>
        <DashboardShell role={role}>{children}</DashboardShell>
      </AuthGuard>
    </AuthProvider>
  );
}
