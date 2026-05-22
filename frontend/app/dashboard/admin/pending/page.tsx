"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Globe,
  Wallet,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Shield,
  Mail,
} from "lucide-react";
import apiClient from "@/lib/api";

interface Institution {
  id: string;
  institution_name: string;
  website: string;
  official_email: string;
  wallet_address: string;
  institution_type: string;
  proof_url: string;
  status: string;
  trust_score: number;
  website_valid: boolean;
  domain_match: boolean;
}

export default function AdminPendingPage() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);

  const fetchPending = async () => {
    try {
      setLoading(true);
      const { data } = await apiClient.get("/institution/pending");
      setInstitutions(data.data ?? []);
    } catch {
      setInstitutions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleAction = async (id: string, action: "approve" | "reject") => {
    setActionId(id);
    try {
      await apiClient.patch(`/institution/${action}/${id}`);
      setInstitutions((prev) =>
        prev.filter((inst) => inst.id !== id)
      );
    } catch {
      // silently fail — the list stays unchanged
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-[#62605A]" />
      </div>
    );
  }

  if (institutions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#EFECE3]">
          <CheckCircle className="size-8 text-[#62605A]" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-[#151515]">
          No pending issuers
        </h3>
        <p className="mt-2 text-sm text-[#4B4A45]">
          All institution applications have been reviewed.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {institutions.map((inst) => (
        <div
          key={inst.id}
          className="border border-[#151515]/10 bg-[#FFFEFA] p-6 transition-colors"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
                  <Building2 className="size-5 text-[#62605A]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#151515]">
                    {inst.institution_name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3D6] px-2.5 py-0.5 text-xs font-medium text-[#8B6F00]">
                    <Clock className="size-3" />
                    Pending
                  </span>
                </div>
              </div>

              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2 text-[#4B4A45]">
                  <Globe className="size-4 shrink-0 text-[#62605A]" />
                  <a
                    href={inst.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate text-[#135E59] underline-offset-2 hover:underline"
                  >
                    {inst.website}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[#4B4A45]">
                  <Mail className="size-4 shrink-0 text-[#62605A]" />
                  <span className="truncate">{inst.official_email}</span>
                </div>
                <div className="flex items-center gap-2 text-[#4B4A45]">
                  <Wallet className="size-4 shrink-0 text-[#62605A]" />
                  <span className="font-mono text-xs">
                    {inst.wallet_address.slice(0, 10)}...
                    {inst.wallet_address.slice(-6)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#4B4A45]">
                  <span className="text-xs font-medium uppercase tracking-[0.1em] text-[#62605A]">
                    Type:
                  </span>
                  <span className="capitalize">{inst.institution_type}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#151515]/10 bg-[#F7F5F0] px-3 py-1.5">
                  <Shield className={`size-3.5 ${inst.trust_score >= 80 ? "text-[#17623B]" : inst.trust_score >= 50 ? "text-[#8B6F00]" : "text-red-600"}`} />
                  <span className="text-xs font-medium text-[#4B4A45]">
                    Trust:{" "}
                    <span className={`font-semibold ${inst.trust_score >= 80 ? "text-[#17623B]" : inst.trust_score >= 50 ? "text-[#8B6F00]" : "text-red-600"}`}>
                      {inst.trust_score}
                    </span>
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#151515]/10 bg-[#F7F5F0] px-3 py-1.5">
                  <span className={`size-1.5 rounded-full ${inst.website_valid ? "bg-[#17623B]" : "bg-red-600"}`} />
                  <span className="text-xs text-[#4B4A45]">
                    Website {inst.website_valid ? "Valid" : "Invalid"}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#151515]/10 bg-[#F7F5F0] px-3 py-1.5">
                  <span className={`size-1.5 rounded-full ${inst.domain_match ? "bg-[#17623B]" : "bg-red-600"}`} />
                  <span className="text-xs text-[#4B4A45]">
                    Domain {inst.domain_match ? "Match" : "Mismatch"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 gap-3">
              <button
                onClick={() => handleAction(inst.id, "reject")}
                disabled={actionId === inst.id}
                className="inline-flex items-center gap-1.5 border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
              >
                {actionId === inst.id ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <XCircle className="size-4" />
                )}
                Reject
              </button>
              <button
                onClick={() => handleAction(inst.id, "approve")}
                disabled={actionId === inst.id}
                className="inline-flex items-center gap-1.5 bg-[#135E59] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0E4E4A] disabled:opacity-50"
              >
                {actionId === inst.id ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <CheckCircle className="size-4" />
                )}
                Approve
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
