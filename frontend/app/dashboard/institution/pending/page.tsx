"use client";

import { Clock, CheckCircle, FileText, Shield, Globe, Mail, Zap, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import apiClient from "@/lib/api";

interface TrustResult {
  website_valid: boolean;
  domain_match: boolean;
  trust_score: number;
}

interface InstitutionItem {
  id: string;
  status: string;
  website_valid: boolean;
  domain_match: boolean;
  trust_score: number;
}

export default function InstitutionPendingPage() {
  const router = useRouter();
  const [institutionId, setInstitutionId] = useState<string | null>(null);
  const [trust, setTrust] = useState<TrustResult | null>(null);
  const [approving, setApproving] = useState(false);

  useEffect(() => {
    apiClient.get("/institution/").then(({ data }) => {
      const list: InstitutionItem[] = data.data ?? [];
      if (list.length > 0) {
        const last = list[list.length - 1];
        setInstitutionId(last.id);
        setTrust({
          website_valid: last.website_valid,
          domain_match: last.domain_match,
          trust_score: last.trust_score ?? 0,
        });
      }
    }).catch(() => {});
  }, []);

  const handleDemoApprove = async () => {
    if (!institutionId) return;
    setApproving(true);
    try {
      await apiClient.patch(`/institution/approve/${institutionId}`);
      router.push("/dashboard/institution");
    } catch {
      setApproving(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="border border-[#151515]/10 bg-[#FFFEFA] p-8 sm:p-12">
        <div className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#E5F3EA]">
            <Clock className="size-8 text-[#17623B]" />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-[#151515]">
            Institution Submitted
          </h2>
          <p className="mt-2 text-sm text-[#4B4A45]">
            Waiting for admin verification. This usually takes 1-2 business
            days.
          </p>
        </div>

        {trust && (
          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="border border-[#151515]/10 bg-[#F7F5F0] p-4 text-center">
              <Globe className="mx-auto size-5 text-[#62605A]" />
              <p className="mt-2 text-xs font-medium text-[#4B4A45]">Website</p>
              <p className={`mt-1 text-sm font-semibold ${trust.website_valid ? "text-[#17623B]" : "text-red-600"}`}>
                {trust.website_valid ? "Valid" : "Invalid"}
              </p>
            </div>
            <div className="border border-[#151515]/10 bg-[#F7F5F0] p-4 text-center">
              <Mail className="mx-auto size-5 text-[#62605A]" />
              <p className="mt-2 text-xs font-medium text-[#4B4A45]">Domain</p>
              <p className={`mt-1 text-sm font-semibold ${trust.domain_match ? "text-[#17623B]" : "text-red-600"}`}>
                {trust.domain_match ? "Match" : "Mismatch"}
              </p>
            </div>
            <div className="border border-[#151515]/10 bg-[#F7F5F0] p-4 text-center">
              <Shield className="mx-auto size-5 text-[#62605A]" />
              <p className="mt-2 text-xs font-medium text-[#4B4A45]">Trust Score</p>
              <p className={`mt-1 text-sm font-semibold ${trust.trust_score >= 80 ? "text-[#17623B]" : trust.trust_score >= 50 ? "text-[#8B6F00]" : "text-red-600"}`}>
                {trust.trust_score}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleDemoApprove}
            disabled={approving || !institutionId}
            className="inline-flex items-center gap-2 rounded-lg bg-[#135E59] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0E4E4A] disabled:opacity-50"
          >
            {approving ? (
              <><Loader2 className="size-4 animate-spin" /> Approving...</>
            ) : (
              <><Zap className="size-4" /> Demo: Approve Institution Now</>
            )}
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-[#76736B]">
          In production, this step is done by the platform admin.
        </p>

        <div className="mt-8 space-y-0">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;
            return (
              <div key={step.label} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className={`flex size-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    step.status === "complete"
                      ? "border-[#135E59] bg-[#E5F3EA]"
                      : step.status === "current"
                        ? "border-[#135E59] bg-white"
                        : "border-[#151515]/10 bg-white"
                  }`}>
                    <Icon className={`size-5 ${
                      step.status === "complete"
                        ? "text-[#17623B]"
                        : step.status === "current"
                          ? "text-[#135E59]"
                          : "text-[#62605A]"
                    }`} />
                  </div>
                  {!isLast && <div className="my-1 h-10 w-px bg-[#151515]/10" />}
                </div>
                <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
                  <h3 className={`text-base font-semibold ${step.status === "upcoming" ? "text-[#62605A]" : "text-[#151515]"}`}>
                    {step.label}
                  </h3>
                  <p className="mt-1 text-sm text-[#4B4A45]">{step.description}</p>
                  {step.status === "current" && (
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="size-1.5 animate-bounce rounded-full bg-[#135E59] [animation-delay:0ms]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-[#135E59] [animation-delay:150ms]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-[#135E59] [animation-delay:300ms]" />
                      </div>
                      <span className="text-xs font-medium text-[#135E59]">In review</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const steps = [
  { label: "Application Submitted", description: "Your institution details have been received", icon: FileText, status: "complete" as const },
  { label: "Trust Validation", description: "Website and domain ownership are being verified", icon: Shield, status: "complete" as const },
  { label: "Under Review", description: "Admin is verifying your credentials and proof", icon: Clock, status: "current" as const },
  { label: "Approved", description: "You will be able to issue credentials on-chain", icon: CheckCircle, status: "upcoming" as const },
];
