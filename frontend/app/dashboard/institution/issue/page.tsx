"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Award, ShieldCheck, Loader2, Wallet,
  CheckSquare, Square, Users, Image, Upload, FileImage, ChevronDown, ChevronUp, Ban
} from "lucide-react";
import { useWallet } from "@/src/hooks/useWallet";
import { issueCredential, checkIssuerVerified, approveIssuer } from "@/src/hooks/useCredential";
import { CONTRACT_ADDRESS, CHAIN_CONFIG } from "@/src/lib/contracts";
import StatusBadge from "@/src/components/lifecycle/StatusBadge";
import RevokeModal from "@/src/components/lifecycle/RevokeModal";
import apiClient from "@/lib/api";

interface InstitutionStatus {
  id: string;
  status: "pending" | "approved" | "rejected";
  wallet_address: string;
}

interface StudentItem {
  id: string;
  name: string;
  email: string;
  verichain_id: string;
  wallet_address: string;
}

interface PreparedItem {
  student_id: string;
  name: string;
  verichain_id: string;
  wallet_address: string;
  credential_id: string;
  credential_name: string;
  metadata_cid: string;
  certificate_cid: string;
}

export default function IssueCertificatePage() {
  const router = useRouter();
  const { address, connect, isConnecting } = useWallet();
  const [institution, setInstitution] = useState<InstitutionStatus | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get("/institution/");
        const list: InstitutionStatus[] = data.data ?? [];
        if (list.length === 0) { router.replace("/dashboard/institution/onboarding"); return; }
        const last = list[list.length - 1];
        if (last.status === "pending") { router.replace("/dashboard/institution/pending"); return; }
        if (last.status === "rejected") { router.replace("/dashboard/institution/onboarding?rejected=1"); return; }
        setInstitution(last);
      } catch { router.replace("/dashboard/institution/onboarding"); return; }
      finally { setChecking(false); }
    })();
  }, [router]);

  const [approving, setApproving] = useState(false);
  const [approveError, setApproveError] = useState<string | null>(null);
  const [approveSuccess, setApproveSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (address) checkIssuerVerified(address).then(setIsVerified);
    else { setIsVerified(false); setApproveSuccess(null); setApproveError(null); }
  }, [address]);

  const handleApproveIssuer = async () => {
    if (!address) return;
    setApproving(true); setApproveError(null); setApproveSuccess(null);
    try {
      const txHash = await approveIssuer(address, "VeriChain Institution", 100);
      setApproveSuccess(`Issuer approved on-chain! TX: ${txHash.slice(0, 10)}...`);
      setIsVerified(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Approval failed";
      setApproveError(msg.includes("OwnableUnauthorized") ? "Only the contract owner can approve issuers. Connect the owner wallet." : msg);
    } finally { setApproving(false); }
  };

  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const [signatureFile, setSignatureFile] = useState<File | null>(null);
  const [templateUrl, setTemplateUrl] = useState("");
  const [signatureUrl, setSignatureUrl] = useState("");
  const [uploadingTemplate, setUploadingTemplate] = useState(false);
  const [uploadingSignature, setUploadingSignature] = useState(false);
  const [showSetup, setShowSetup] = useState(false);

  const handleUploadTemplate = async (file: File) => {
    setUploadingTemplate(true);
    try {
      const fd = new FormData(); fd.append("file", file);
      const { data } = await apiClient.post("/certificate/upload-template", fd);
      setTemplateUrl(data.url); setTemplateFile(file);
    } catch { alert("Template upload failed"); }
    finally { setUploadingTemplate(false); }
  };

  const handleUploadSignature = async (file: File) => {
    setUploadingSignature(true);
    try {
      const fd = new FormData(); fd.append("file", file);
      const { data } = await apiClient.post("/certificate/upload-signature", fd);
      setSignatureUrl(data.url); setSignatureFile(file);
    } catch { alert("Signature upload failed"); }
    finally { setUploadingSignature(false); }
  };

  const [students, setStudents] = useState<StudentItem[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [credentialName, setCredentialName] = useState("");

  const fetchStudents = useCallback(async () => {
    setLoadingStudents(true);
    try { const { data } = await apiClient.get("/student/list"); setStudents(data?.data || []); }
    catch {} finally { setLoadingStudents(false); }
  }, []);

  useEffect(() => { if (institution) fetchStudents(); }, [institution, fetchStudents]);

  const toggleStudent = (id: string) => {
    setSelectedIds(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };
  const toggleAll = () => {
    if (selectedIds.size === students.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(students.map(s => s.id)));
  };

  const [issuing, setIssuing] = useState(false);
  const [issueError, setIssueError] = useState<string | null>(null);
  const [issueSuccess, setIssueSuccess] = useState<string | null>(null);
  const [issuedCount, setIssuedCount] = useState(0);
  const [revokeTarget, setRevokeTarget] = useState<{ id: string; name: string } | null>(null);

  const handleRevoke = async (reason: string) => {
    if (!revokeTarget || !address) return;
    const { data } = await apiClient.patch(`/revocation/revoke/${revokeTarget.id}`, null, {
      params: { issuer_wallet: address },
    });
    if (!data.success) throw new Error(data.detail || "Revocation failed");
  };

  const handleBatchIssue = async () => {
    if (!address || selectedIds.size === 0 || !credentialName.trim()) return;
    if (!isVerified) { setIssueError("Your wallet is not a verified issuer on-chain. Click 'Approve Issuer on-chain' above or have the contract owner approve your wallet."); return; }
    setIssueError(null); setIssueSuccess(null); setIssuing(true); setIssuedCount(0);
    try {
      const { data } = await apiClient.post("/credential/batch-prepare", {
        credential_name: credentialName.trim(), student_ids: Array.from(selectedIds),
        template_url: templateUrl, signature_url: signatureUrl,
        issuer_name: "VeriChain Institution",
      });
      const items: PreparedItem[] = data?.data || [];
      let success = 0;
      let lastErr = "";
      for (const item of items) {
        try {
          const result = await issueCredential(item.credential_id, item.metadata_cid, item.wallet_address);
          await apiClient.post("/credential/record", {
            credential_id: item.credential_id, credential_name: item.credential_name,
            owner_id: item.wallet_address, metadata_cid: item.metadata_cid,
            tx_hash: result.txHash, status: "issued", certificate_cid: item.certificate_cid,
          });
          success++; setIssuedCount(success);
        } catch (err) {
          lastErr = err instanceof Error ? err.message : "Unknown error";
          console.error(`Failed: ${item.name}`, err);
        }
      }
      if (success > 0) {
        setIssueSuccess(`Issued ${success} of ${items.length} credentials!`);
        setCredentialName(""); setSelectedIds(new Set()); fetchStudents();
      }
      if (lastErr) setIssueError(lastErr);
    } catch (err: unknown) {
      setIssueError(err instanceof Error ? err.message : "Batch preparation failed");
    } finally { setIssuing(false); }
  };

  if (checking) return <div className="flex items-center justify-center py-24"><Loader2 className="size-8 animate-spin text-[#62605A]" /></div>;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#151515]">Issue Certificate</h2>
        <p className="mt-1 text-sm text-[#4B4A45]">Select students, configure certificate, and issue on-chain.</p>
      </div>

      {!address ? (
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-12 text-center">
          <Wallet className="mx-auto size-10 text-[#62605A]" />
          <h3 className="mt-4 text-lg font-semibold text-[#151515]">Connect Your Wallet</h3>
          <p className="mt-2 text-sm text-[#4B4A45]">Connect your institution wallet to start issuing credentials on-chain.</p>
          <button onClick={connect} disabled={isConnecting}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white hover:bg-[#2A2925]">
            {isConnecting ? "Connecting..." : "Connect MetaMask"}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs text-green-700">
              <ShieldCheck className="size-3.5" />{address.slice(0, 6)}...{address.slice(-4)}
            </span>
            {isVerified ? (
              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">On-Chain Verified Issuer</span>
            ) : (
              <button onClick={handleApproveIssuer} disabled={approving}
                className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-100 disabled:opacity-50">
                {approving ? "Approving..." : "Approve Issuer on-chain"}
              </button>
            )}
          </div>
          {approveError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2"><p className="text-xs text-red-600">{approveError}</p></div>}
          {approveSuccess && <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2"><p className="text-xs font-medium text-green-700">{approveSuccess}</p></div>}

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left: Issue Form */}
            <div>
              {/* Certificate Setup Toggle */}
              <button onClick={() => setShowSetup(!showSetup)}
                className="flex w-full items-center justify-between rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-3 text-left text-sm font-medium text-[#151515] hover:bg-[#EFECE3]">
                <span className="flex items-center gap-2"><Image className="size-4" />Certificate Template &amp; Signature</span>
                {showSetup ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
              </button>

              {showSetup && (
                <div className="mt-3 space-y-4 rounded-lg border border-[#151515]/10 bg-[#F7F5F0] p-4">
                  <div>
                    <label className="text-xs font-medium text-[#62605A]">Certificate Template (PNG/JPG/PDF)</label>
                    <div className="mt-1 flex items-center gap-3">
                      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#151515]/20 bg-white px-4 py-2.5 text-sm text-[#62605A] hover:border-[#135E59]">
                        <Upload className="size-4" />{templateFile ? templateFile.name : "Upload Template"}
                        <input type="file" accept=".png,.jpg,.jpeg,.pdf" className="hidden"
                          onChange={e => { const f = e.target.files?.[0]; if (f) handleUploadTemplate(f); }} />
                      </label>
                      {uploadingTemplate && <Loader2 className="size-4 animate-spin text-[#135E59]" />}
                      {templateUrl && <span className="text-xs text-green-600">Uploaded ✓</span>}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#62605A]">Digital Signature (PNG with transparency)</label>
                    <div className="mt-1 flex items-center gap-3">
                      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#151515]/20 bg-white px-4 py-2.5 text-sm text-[#62605A] hover:border-[#135E59]">
                        <FileImage className="size-4" />{signatureFile ? signatureFile.name : "Upload Signature"}
                        <input type="file" accept=".png,.jpg,.jpeg" className="hidden"
                          onChange={e => { const f = e.target.files?.[0]; if (f) handleUploadSignature(f); }} />
                      </label>
                      {uploadingSignature && <Loader2 className="size-4 animate-spin text-[#135E59]" />}
                      {signatureUrl && <span className="text-xs text-green-600">Uploaded ✓</span>}
                    </div>
                  </div>
                  {templateUrl && (
                    <p className="text-xs text-[#76736B]">
                      Certificate will render: student name at center, credential name below, signature at bottom-right, date at bottom-left.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5">
                <label className="text-xs font-medium text-[#62605A]">Credential / Event Name</label>
                <input value={credentialName} onChange={e => setCredentialName(e.target.value)}
                  placeholder="e.g. Bachelor of Science in Computer Science"
                  className="mt-1 w-full rounded-lg border border-[#151515]/10 bg-[#F7F5F0] px-4 py-2.5 text-sm outline-none focus:border-[#151515]/30" />
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-[#62605A]">Select Students</label>
                  <span className="text-xs text-[#76736B]">{selectedIds.size} of {students.length} selected</span>
                </div>
                {loadingStudents ? (
                  <div className="mt-2 flex items-center justify-center py-8 text-sm text-[#62605A]">
                    <Loader2 className="mr-2 size-4 animate-spin" /> Loading students...
                  </div>
                ) : students.length === 0 ? (
                  <div className="mt-2 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#151515]/10 bg-[#F7F5F0] py-8">
                    <Users className="size-8 text-[#62605A]" />
                    <p className="mt-2 text-sm text-[#4B4A45]">No students uploaded yet</p>
                    <button onClick={() => router.push("/dashboard/institution/upload-students")}
                      className="mt-2 text-xs font-medium text-[#135E59] underline">Upload students via CSV</button>
                  </div>
                ) : (
                  <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border border-[#151515]/10">
                    <button onClick={toggleAll}
                      className="flex w-full items-center gap-2 border-b border-[#151515]/5 bg-[#F7F5F0] px-3 py-2 text-left text-xs font-medium text-[#62605A] hover:bg-[#EFECE3]">
                      {selectedIds.size === students.length ? <CheckSquare className="size-3.5 text-[#135E59]" /> : <Square className="size-3.5" />}
                      {selectedIds.size === students.length ? "Deselect All" : "Select All"}
                    </button>
                    {students.map(s => (
                      <button key={s.id} onClick={() => toggleStudent(s.id)}
                        className="flex w-full items-center gap-3 border-b border-[#151515]/5 px-3 py-2.5 text-left transition-colors hover:bg-[#F7F5F0] last:border-b-0">
                        {selectedIds.has(s.id) ? <CheckSquare className="size-4 shrink-0 text-[#135E59]" /> : <Square className="size-4 shrink-0 text-[#62605A]" />}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#151515]">{s.name}</p>
                          <p className="truncate text-xs text-[#76736B]">{s.verichain_id} · {s.email}</p>
                        </div>
                        {s.wallet_address && <span className="shrink-0 text-[10px] text-[#62605A]">{s.wallet_address.slice(0, 6)}...</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {issueError && <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5"><p className="text-xs text-red-600">{issueError}</p></div>}
              {issueSuccess && <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2.5"><p className="text-xs font-medium text-green-700">{issueSuccess}</p></div>}

              <button onClick={handleBatchIssue}
                disabled={issuing || !credentialName.trim() || selectedIds.size === 0 || students.length === 0}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#151515] px-5 py-3 text-sm font-medium text-white hover:bg-[#2A2925] disabled:opacity-50">
                {issuing
                  ? <><Loader2 className="size-4 animate-spin" /> Issuing {issuedCount}/{selectedIds.size}...</>
                  : <><Award className="size-4" /> Issue to {selectedIds.size} Student{selectedIds.size !== 1 ? "s" : ""}</>}
              </button>
            </div>

            {/* Right: Preview / How it works */}
            <div className="rounded-lg border border-[#151515]/10 bg-[#F7F5F0] p-5">
              <h4 className="text-sm font-semibold text-[#151515]">Issuance Workflow</h4>
              <ol className="mt-4 space-y-3 text-sm text-[#4B4A45]">
                <li className="flex items-start gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#151515] text-xs text-white">1</span>
                  <span><strong>Connect</strong> your MetaMask wallet (institution must be a verified issuer on-chain).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#151515] text-xs text-white">2</span>
                  <span><strong>Upload</strong> certificate template and signature image (optional).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#151515] text-xs text-white">3</span>
                  <span><strong>Name</strong> the credential (e.g. &quot;Bachelor of Science&quot;).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#151515] text-xs text-white">4</span>
                  <span><strong>Select</strong> one or more students from the list.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#151515] text-xs text-white">5</span>
                  <span><strong>Issue</strong> — certificate renders, uploads to IPFS, metadata created, and on-chain transaction submitted.</span>
                </li>
              </ol>
              <div className="mt-5 rounded-lg bg-[#FFFEFA] p-3 text-xs text-[#76736B]">
                <p>Smart Contract: <code className="text-[#135E59]">{CONTRACT_ADDRESS.slice(0, 10)}...{CONTRACT_ADDRESS.slice(-6)}</code></p>
                <p className="mt-1">Chain: Polygon Amoy (Testnet)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Issued Credentials with Revoke */}
        <div className="rounded-2xl border border-[#151515]/10 bg-[#FFFEFA] p-6">
          <h3 className="text-sm font-semibold text-[#151515]">Recently Issued Credentials</h3>
          <p className="mt-1 text-xs text-[#4B4A45]">Manage and revoke issued credentials.</p>
          <div className="mt-4 space-y-2">
            <RecentlyIssuedList onRevoke={(id, name) => setRevokeTarget({ id, name })} />
          </div>
        </div>
      </div>
      )}

      {revokeTarget && (
        <RevokeModal
          credentialId={revokeTarget.id}
          credentialName={revokeTarget.name}
          open
          onClose={() => setRevokeTarget(null)}
          onConfirm={handleRevoke}
        />
      )}
    </div>
  );
}

function RecentlyIssuedList({ onRevoke }: { onRevoke: (id: string, name: string) => void }) {
  const [creds, setCreds] = useState<Array<{ id: string; credential_name: string; owner_id: string; status: string; created_at: string }>>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    apiClient.get("/credential/all").then(({ data }) => setCreds(data?.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="flex items-center justify-center py-6"><Loader2 className="size-5 animate-spin text-[#62605A]" /></div>;
  if (creds.length === 0) return <p className="py-6 text-center text-sm text-[#76736B]">No credentials issued yet.</p>;
  return (
    <>
      {creds.slice(0, 10).map((cred) => (
        <div key={cred.id} className="flex items-center justify-between rounded-lg border border-[#151515]/5 bg-[#F7F5F0] px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[#151515]">{cred.credential_name || cred.id}</p>
            <p className="text-xs text-[#76736B]">Owner: {cred.owner_id?.slice(0, 6)}...{cred.owner_id?.slice(-4)}</p>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={(cred.status as "revoked" | "issued" | "verified") || "issued"} size="sm" />
            {cred.status !== "revoked" && (
              <button onClick={() => onRevoke(cred.id, cred.credential_name || cred.id)}
                className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">
                <Ban className="size-3" /> Revoke
              </button>
            )}
          </div>
        </div>
      ))}
    </>
  );
}
