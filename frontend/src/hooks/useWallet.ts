"use client";

import { useState, useCallback, useEffect } from "react";
import { connectWallet, resetWallet } from "@/src/lib/provider";

export function useWallet() {
  const [address, setAddress] = useState<string>("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);
    try {
      const addr = await connectWallet();
      setAddress(addr);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to connect wallet";
      setError(msg);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    resetWallet();
    setAddress("");
    setError(null);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;
    const handler = (...args: unknown[]) => {
      const accounts = args[0] as unknown[];
      if (Array.isArray(accounts)) {
        if (accounts.length === 0) {
          setAddress("");
        } else {
          setAddress(accounts[0] as string);
        }
      }
    };
    const eth = window.ethereum as { on: (event: string, cb: (...args: unknown[]) => void) => void; removeListener: (event: string, cb: (...args: unknown[]) => void) => void };
    eth.on("accountsChanged", handler);
    return () => {
      eth.removeListener("accountsChanged", handler);
    };
  }, []);

  return { address, isConnecting, error, connect, disconnect };
}
