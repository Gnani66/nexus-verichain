const steps = ["Basic Info", "Verification", "Review", "Submitted"];

export default function InstitutionStepper({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center gap-0">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <div key={step} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`flex size-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  isCompleted
                    ? "bg-[#E5F3EA] text-[#17623B]"
                    : isCurrent
                      ? "bg-[#135E59] text-white"
                      : "bg-[#EFECE3] text-[#62605A]"
                }`}
              >
                {isCompleted ? "✓" : index + 1}
              </div>
              <span
                className={`hidden text-sm font-medium sm:inline ${
                  isCurrent ? "text-[#151515]" : "text-[#62605A]"
                }`}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`mx-3 h-px w-12 sm:w-16 ${
                  index < currentStep ? "bg-[#135E59]" : "bg-[#151515]/10"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
