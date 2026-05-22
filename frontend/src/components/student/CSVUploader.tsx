"use client";

import { useCallback, useState } from "react";
import { Upload, FileText, X } from "lucide-react";

interface CSVUploaderProps {
  onFileSelect: (file: File) => void;
}

export default function CSVUploader({ onFileSelect }: CSVUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.name.endsWith(".csv")) return;
      setSelectedFile(file);
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleBrowse = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clearFile = useCallback(() => {
    setSelectedFile(null);
  }, []);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed p-10 text-center transition-colors ${
        dragOver
          ? "border-[#135E59] bg-[#E5F3EA]"
          : selectedFile
            ? "border-[#135E59]/40 bg-[#F7F5F0]"
            : "border-[#151515]/20 bg-[#F7F5F0]"
      }`}
    >
      {selectedFile ? (
        <div className="flex items-center justify-center gap-3">
          <FileText className="size-6 text-[#135E59]" />
          <span className="text-sm font-medium text-[#151515]">
            {selectedFile.name}
          </span>
          <button
            onClick={clearFile}
            className="rounded-full p-1 text-[#62605A] transition-colors hover:bg-[#ECE8DC] hover:text-[#151515]"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <>
          <Upload className="mx-auto size-8 text-[#62605A]" />
          <p className="mt-3 text-sm text-[#4B4A45]">
            <span className="font-medium text-[#135E59] cursor-pointer">
              Browse file
            </span>{" "}
            or drag and drop
          </p>
          <p className="mt-1 text-xs text-[#76736B]">CSV format only</p>
          <input
            type="file"
            accept=".csv"
            onChange={handleBrowse}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </>
      )}
    </div>
  );
}
