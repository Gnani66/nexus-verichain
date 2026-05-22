"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import apiClient from "@/lib/api";
import CSVUploader from "@/src/components/student/CSVUploader";
import UploadResults from "@/src/components/student/UploadResults";

interface UploadResult {
  total: number;
  created: number;
  existing: number;
}

export default function UploadStudentsPage() {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UploadResult | null>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await apiClient.post("/student/bulk-upload", formData);
      setResult(data);
    } catch {
      setError("Upload failed. Check the file format and try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#EFECE3]">
          <Upload className="size-5 text-[#62605A]" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-[#151515]">
          Upload Student Records
        </h2>
        <p className="mt-1 text-sm text-[#4B4A45]">
          Upload a CSV file to bulk-create student accounts. Duplicate emails
          will be skipped.
        </p>
      </div>

      <CSVUploader onFileSelect={handleFile} />

      {uploading && (
        <div className="mt-6 flex items-center justify-center gap-2 py-6 text-sm text-[#62605A]">
          <div className="size-4 animate-spin rounded-full border-2 border-[#135E59] border-t-transparent" />
          Processing upload...
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6">
          <UploadResults
            total={result.total}
            created={result.created}
            existing={result.existing}
          />
        </div>
      )}

      <div className="mt-8 border border-[#151515]/10 bg-[#F7F5F0] p-5">
        <h4 className="text-sm font-semibold text-[#151515]">
          CSV Format
        </h4>
        <pre className="mt-2 overflow-x-auto text-xs text-[#4B4A45]">
{`name,email,roll_number,program
Gnanesh,gnanesh@test.com,21CS01,CSE
Rahul,rahul@test.com,21CS02,AI`}
        </pre>
        <p className="mt-2 text-xs text-[#62605A]">
          Only the <strong>name</strong> and <strong>email</strong> columns are
          required. Duplicate emails are automatically detected.
        </p>
      </div>
    </div>
  );
}
