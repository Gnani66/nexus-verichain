"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, Check, X, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { institutionSchema, type InstitutionFormData } from "@/src/lib/institutionSchema";
import apiClient from "@/lib/api";
import InstitutionStepper from "./InstitutionStepper";

export default function InstitutionForm({ role }: { role: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isValid },
  } = useForm<InstitutionFormData>({
    resolver: zodResolver(institutionSchema),
    mode: "onChange",
  });

  const values = watch();

  const handleNext = async () => {
    const fields: (keyof InstitutionFormData)[] =
      step === 0
        ? ["institution_name", "website", "official_email", "institution_type"]
        : ["wallet_address"];
    const valid = await trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await apiClient.post("/institution/register", values);
      setStep(3);
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "response" in err
          ? (err as { response: { data: { detail?: string } } }).response?.data?.detail || "Submission failed"
          : "Network error — is the backend running?";
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-10">
        <InstitutionStepper currentStep={step} />
      </div>

      {step === 0 && (
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[#151515]">
              Institution Name
            </label>
            <input
              type="text"
              {...register("institution_name")}
              placeholder="e.g. Stanford University"
              className="mt-1.5 block w-full border border-[#151515]/10 bg-[#F7F5F0] px-4 py-3 text-sm text-[#151515] placeholder:text-[#76736B] focus:border-[#135E59]/40 focus:outline-none"
            />
            {errors.institution_name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <X className="size-3" />
                {errors.institution_name.message}
              </p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-[#151515]">Website</label>
            <input
              type="url"
              {...register("website")}
              placeholder="https://"
              className="mt-1.5 block w-full border border-[#151515]/10 bg-[#F7F5F0] px-4 py-3 text-sm text-[#151515] placeholder:text-[#76736B] focus:border-[#135E59]/40 focus:outline-none"
            />
            {errors.website && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <X className="size-3" />
                {errors.website.message}
              </p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-[#151515]">
              Official Email
            </label>
            <input
              type="email"
              {...register("official_email")}
              placeholder="registrar@institution.edu"
              className="mt-1.5 block w-full border border-[#151515]/10 bg-[#F7F5F0] px-4 py-3 text-sm text-[#151515] placeholder:text-[#76736B] focus:border-[#135E59]/40 focus:outline-none"
            />
            {errors.official_email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <X className="size-3" />
                {errors.official_email.message}
              </p>
            )}
            <p className="mt-1.5 text-xs text-[#62605A]">
              Used to verify domain ownership (e.g. registrar@cit.edu)
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-[#151515]">
              Institution Type
            </label>
            <select
              {...register("institution_type")}
              className="mt-1.5 block w-full border border-[#151515]/10 bg-[#F7F5F0] px-4 py-3 text-sm text-[#151515] focus:border-[#135E59]/40 focus:outline-none"
            >
              <option value="">Select type</option>
              <option value="university">University</option>
              <option value="college">College</option>
              <option value="bootcamp">Bootcamp</option>
              <option value="training">Training Provider</option>
              <option value="other">Other</option>
            </select>
            {errors.institution_type && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <X className="size-3" />
                {errors.institution_type.message}
              </p>
            )}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-[#151515]">
              Wallet Address
            </label>
            <input
              type="text"
              {...register("wallet_address")}
              placeholder="0x..."
              className="mt-1.5 block w-full border border-[#151515]/10 bg-[#F7F5F0] px-4 py-3 text-sm font-mono text-[#151515] placeholder:text-[#76736B] focus:border-[#135E59]/40 focus:outline-none"
            />
            {errors.wallet_address && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <X className="size-3" />
                {errors.wallet_address.message}
              </p>
            )}
            <p className="mt-1.5 text-xs text-[#62605A]">
              Your blockchain wallet address for credential signing
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-[#151515]">
              Proof of Institution
            </label>
            <div className="mt-1.5 flex items-center justify-center border border-dashed border-[#151515]/20 bg-[#F7F5F0] px-6 py-10 text-center">
              <div>
                <p className="text-sm text-[#4B4A45]">
                  Upload proof documentation
                </p>
                <p className="mt-1 text-xs text-[#76736B]">
                  Accreditation letter, license, or certificate
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="border border-[#151515]/10 bg-[#F7F5F0] p-5">
            <div className="grid gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#62605A]">Name</span>
                <span className="font-medium text-[#151515]">
                  {values.institution_name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#62605A]">Website</span>
                <span className="font-medium text-[#151515]">
                  {values.website}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#62605A]">Official Email</span>
                <span className="font-medium text-[#151515]">
                  {values.official_email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#62605A]">Type</span>
                <span className="font-medium text-[#151515] capitalize">
                  {values.institution_type}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#62605A]">Wallet</span>
                <span className="font-medium font-mono text-[#151515]">
                  {values.wallet_address?.slice(0, 10)}...
                </span>
              </div>
            </div>
          </div>
          {submitError && (
            <div className="flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              <X className="mt-0.5 size-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}
          {!submitError && (
            <div className="flex items-start gap-3 rounded-lg bg-[#E5F3EA] p-4 text-sm text-[#17623B]">
              <Check className="mt-0.5 size-4 shrink-0" />
              <span>Your information will be reviewed by the platform admin.</span>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="py-10 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#E5F3EA]">
            <Check className="size-8 text-[#17623B]" />
          </div>
          <h3 className="mt-5 text-xl font-semibold text-[#151515]">
            Application Submitted
          </h3>
          <p className="mt-2 text-sm text-[#4B4A45]">
            Your institution is pending approval. You will be notified once
            verified.
          </p>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-[#151515]/10 pt-6">
        {step > 0 && step < 3 ? (
          <button
            onClick={() => {
              setStep((s) => s - 1);
              setSubmitError(null);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B4A45] transition-colors hover:text-[#151515]"
          >
            <ArrowLeft className="size-4" /> Back
          </button>
        ) : (
          <div />
        )}
        {step < 2 ? (
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 bg-[#151515] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2925]"
          >
            Continue <ArrowRight className="size-4" />
          </button>
        ) : step === 2 ? (
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={submitting}
            className="inline-flex items-center gap-1.5 bg-[#135E59] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0E4E4A] disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                Submit <ArrowRight className="size-4" />
              </>
            )}
          </button>
        ) : (
          <button
            onClick={() => router.push("/dashboard/institution/pending")}
            className="inline-flex items-center gap-1.5 bg-[#151515] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2A2925]"
          >
            View Status <ArrowRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
