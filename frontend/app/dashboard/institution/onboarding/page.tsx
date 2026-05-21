import InstitutionForm from "@/src/components/institution/InstitutionForm";

export default function InstitutionOnboarding() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">
        Institution Verification
      </h2>
      <p className="mt-1 text-sm text-[#4B4A45]">
        Complete your profile to start issuing credentials on-chain.
      </p>

      <div className="mt-8 border border-[#151515]/10 bg-[#FFFEFA] p-8">
        <InstitutionForm role="institution" />
      </div>
    </div>
  );
}
