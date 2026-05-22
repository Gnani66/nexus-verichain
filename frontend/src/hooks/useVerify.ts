"use client";

import { useState, useCallback } from "react";
import { verifyCredential } from "./useCredential";

export interface VerificationResult {
  valid: boolean;
  revoked: boolean;
  owner: string;
  issuer: string;
  timestamp: Date;
  loading: boolean;
  error: string | null;
}

export function useVerify() {
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verify = useCallback(async (credentialId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await verifyCredential(credentialId);
      setResult({
        ...data,
        timestamp: new Date(data.timestamp * 1000),
        loading: false,
        error: null,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Verification failed";
      setError(msg);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { result, loading, error, verify };
}
