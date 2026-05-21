"use client";

import { Clock, CheckCircle, FileText } from "lucide-react";

const steps = [
  {
    label: "Application Submitted",
    description: "Your institution details have been received",
    icon: FileText,
    status: "complete" as const,
  },
  {
    label: "Under Review",
    description: "Admin is verifying your credentials and proof",
    icon: Clock,
    status: "current" as const,
  },
  {
    label: "Approved",
    description: "You will be able to issue credentials on-chain",
    icon: CheckCircle,
    status: "upcoming" as const,
  },
];

export default function InstitutionPendingPage() {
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

        <div className="mt-12 space-y-0">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.label} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      step.status === "complete"
                        ? "border-[#135E59] bg-[#E5F3EA]"
                        : step.status === "current"
                          ? "border-[#135E59] bg-white"
                          : "border-[#151515]/10 bg-white"
                    }`}
                  >
                    <Icon
                      className={`size-5 ${
                        step.status === "complete"
                          ? "text-[#17623B]"
                          : step.status === "current"
                            ? "text-[#135E59]"
                            : "text-[#62605A]"
                      }`}
                    />
                  </div>
                  {!isLast && (
                    <div className="my-1 h-10 w-px bg-[#151515]/10" />
                  )}
                </div>
                <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
                  <h3
                    className={`text-base font-semibold ${
                      step.status === "upcoming"
                        ? "text-[#62605A]"
                        : "text-[#151515]"
                    }`}
                  >
                    {step.label}
                  </h3>
                  <p className="mt-1 text-sm text-[#4B4A45]">
                    {step.description}
                  </p>
                  {step.status === "current" && (
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="size-1.5 animate-bounce rounded-full bg-[#135E59] [animation-delay:0ms]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-[#135E59] [animation-delay:150ms]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-[#135E59] [animation-delay:300ms]" />
                      </div>
                      <span className="text-xs font-medium text-[#135E59]">
                        In review
                      </span>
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
