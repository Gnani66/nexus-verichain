"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Loader2 } from "lucide-react";
import apiClient from "@/lib/api";

export default function ActivatePage({
  params,
}: {
  params: { token: string };
}) {
  const { token } = params;
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activated, setActivated] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirm) { setError("Passwords do not match"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }

    setLoading(true);
    try {
      const res = await apiClient.post(`/user/activate/${token}`, {
        name: name || undefined,
        password,
      });
      if (res.data.success) {
        setActivated(true);
      } else {
        setError(res.data.message || "Activation failed");
      }
    } catch {
      setError("Invalid or expired activation link");
    } finally {
      setLoading(false);
    }
  };

  if (activated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5">
        <div className="w-full max-w-md rounded-3xl border border-[#151515]/10 bg-[#FFFEFA] p-10 text-center">
          <CheckCircle className="mx-auto size-12 text-[#17623B]" />
          <h1 className="mt-4 text-2xl font-semibold text-[#151515]">Account Activated!</h1>
          <p className="mt-2 text-base text-[#4B4A45]">
            Your account is ready. Sign in to access your credentials.
          </p>
          <button onClick={() => router.push("/login?role=student")}
            className="mt-6 w-full rounded-lg bg-[#135E59] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0E4A46]">
            Go to Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5">
      <div className="w-full max-w-md rounded-3xl border border-[#151515]/10 bg-[#FFFEFA] p-10">
        <h1 className="mb-2 text-2xl font-semibold text-[#151515]">Activate Account</h1>
        <p className="mb-8 text-base text-[#4B4A45]">
          Set your name and password to activate your account.
        </p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#151515]">Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)}
              className="w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-2.5 text-[#151515] outline-none focus:border-[#135E59]/40"
              placeholder="Your name" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#151515]">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-2.5 text-[#151515] outline-none focus:border-[#135E59]/40"
              placeholder="At least 6 characters" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#151515]">Confirm Password</label>
            <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)}
              className="w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-2.5 text-[#151515] outline-none focus:border-[#135E59]/40"
              placeholder="Repeat password" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#135E59] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0E4A46] disabled:opacity-50">
            {loading ? <><Loader2 className="size-4 animate-spin" /> Activating...</> : "Activate"}
          </button>
        </form>
      </div>
    </div>
  );
}
