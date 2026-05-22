"use client";

import { useEffect, useState } from "react";
import { Bookmark, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import CandidateCard from "@/src/components/employer/CandidateCard";
import apiClient from "@/lib/api";

interface SavedCandidate {
  id: string;
  candidate_id: string;
  employer_wallet: string;
  created_at: string;
}

export default function CandidatesPage() {
  const router = useRouter();
  const [candidates, setCandidates] = useState<SavedCandidate[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCandidates = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get("/verification/candidates");
      setCandidates(data?.data || []);
    } catch { /**/ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCandidates(); }, []);

  const handleRemove = async (id: string) => {
    try {
      await apiClient.delete(`/verification/candidate/${id}`);
      setCandidates((prev) => prev.filter((c) => c.id !== id));
    } catch { /**/ }
  };

  if (loading) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#151515]">Saved Candidates</h2>
      <p className="mt-1 text-sm text-[#4B4A45]">Candidates you have bookmarked during verification.</p>

      {candidates.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-12 text-center">
          <Bookmark className="mx-auto size-8 text-[#62605A]" />
          <p className="mt-3 text-sm text-[#4B4A45]">No saved candidates yet.</p>
          <p className="mt-1 text-xs text-[#76736B]">Click "Save Candidate" after verifying a credential.</p>
          <button onClick={() => router.push("/dashboard/employer/verify")}
            className="mt-4 rounded-lg bg-[#151515] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2A2925]">
            Verify a Credential
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {candidates.map((c) => (
            <CandidateCard
              key={c.id}
              id={c.id}
              name={c.candidate_id}
              credentials="Verified candidate"
              onView={() => router.push(`/dashboard/employer/verify/${c.candidate_id}`)}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}
