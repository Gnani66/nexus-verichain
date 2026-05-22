"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Loader2, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";

export default function StudentLoginForm() {
  const router = useRouter();
  const { login, register, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    router.replace("/dashboard/student");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Fill in all fields"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      if (isRegister) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      router.push("/dashboard/student");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#62605A]">
          Student Access
        </p>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#EFECE3]">
          <GraduationCap className="size-8 text-[#62605A]" />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-[#151515]">
          {isRegister ? "Create Account" : "Sign In"}
        </h2>
        <p className="mt-2 text-sm text-[#4B4A45]">
          {isRegister
            ? "Create your account to start receiving credentials."
            : "Sign in to view your blockchain credentials."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#151515]">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-2.5 text-[#151515] outline-none focus:border-[#135E59]/40"
            placeholder="you@college.edu" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#151515]">Password</label>
          <div className="relative">
            <input type={showPw ? "text" : "password"} value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-2.5 pr-10 text-[#151515] outline-none focus:border-[#135E59]/40"
              placeholder="At least 6 characters" />
            <button type="button" onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#62605A]">
              {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#151515] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2A2925] disabled:opacity-50">
          {loading ? <><Loader2 className="size-4 animate-spin" /> Please wait...</>
            : <>{isRegister ? "Create Account" : "Sign In"} <ArrowRight className="size-4" /></>}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#76736B]">
        {isRegister ? "Already have an account? " : "Don't have an account? "}
        <button onClick={() => { setIsRegister(!isRegister); setError(""); }}
          className="font-medium text-[#135E59] underline underline-offset-2 hover:text-[#0E4E4A]">
          {isRegister ? "Sign in" : "Create one"}
        </button>
      </p>

      <p className="mt-4 text-center text-xs text-[#76736B]">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}
