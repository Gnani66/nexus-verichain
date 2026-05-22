"use client";

import { Contract, TransactionReceipt } from "ethers";
import VeriChainRegistry from "@/abis/VeriChainRegistry.json";
import { CONTRACT_ADDRESS } from "@/src/lib/contracts";
import { getSigner, getProvider } from "@/src/lib/provider";
import { createMetadataHash } from "@/src/lib/hash";

export interface IssueResult {
  txHash: string;
  blockNumber: number;
}

export async function getContract(): Promise<Contract> {
  const signer = await getSigner();
  return new Contract(CONTRACT_ADDRESS, VeriChainRegistry.abi, signer);
}

export async function issueCredential(
  credentialId: string,
  metadataCID: string,
  studentWallet: string
): Promise<IssueResult> {
  const credentialHash = createMetadataHash(metadataCID);

  const contract = await getContract();
  const overrides = await getGasOverrides();
  const tx = await contract.issueCredential(
    credentialId,
    credentialHash,
    metadataCID,
    studentWallet,
    overrides
  );

  const receipt: TransactionReceipt = await tx.wait();

  return {
    txHash: receipt.hash,
    blockNumber: receipt.blockNumber,
  };
}

export async function verifyCredential(
  credentialId: string
): Promise<{ valid: boolean; revoked: boolean; owner: string; issuer: string; timestamp: number }> {
  const provider = await getProvider();
  const contract = new Contract(CONTRACT_ADDRESS, VeriChainRegistry.abi, provider);

  const result = await contract.verifyCredential(credentialId);
  const cred = result[2];

  return {
    valid: result[0],
    revoked: result[1],
    owner: cred.owner,
    issuer: cred.issuer,
    timestamp: Number(cred.timestamp),
  };
}

export async function createIdentity(vcnId: string): Promise<string> {
  const contract = await getContract();
  const tx = await contract.createIdentity(vcnId);
  const receipt = await tx.wait();
  return receipt.hash;
}

export async function revokeCredential(credentialId: string): Promise<string> {
  const contract = await getContract();
  const tx = await contract.revokeCredential(credentialId);
  const receipt = await tx.wait();
  return receipt.hash;
}

export async function checkIssuerVerified(wallet: string): Promise<boolean> {
  const provider = await getProvider();
  const contract = new Contract(CONTRACT_ADDRESS, VeriChainRegistry.abi, provider);
  return contract.isIssuerVerified(wallet);
}

export async function getCredentialsByOwner(owner: string): Promise<string[]> {
  const provider = await getProvider();
  const contract = new Contract(CONTRACT_ADDRESS, VeriChainRegistry.abi, provider);
  return contract.getCredentialsByOwner(owner);
}

async function getGasOverrides() {
  const MIN_PRIORITY = 30000000000; // 30 gwei in wei
  const provider = await getProvider();
  const fee = await provider.getFeeData();
  // Convert fee data to numbers, assuming they are not too big for gas prices
  const maxFee = fee.maxFeePerGas ? Number(fee.maxFeePerGas) : 0;
  const maxPriorityFee = fee.maxPriorityFeePerGas ? Number(fee.maxPriorityFeePerGas) : 0;
  const priority = maxPriorityFee || MIN_PRIORITY;
  const capped = priority < MIN_PRIORITY ? MIN_PRIORITY : priority;
  return {
    maxFeePerGas: maxFee && maxFee > capped ? maxFee : capped * 2,
    maxPriorityFeePerGas: capped,
    gasLimit: 500000, // 0.0005 eth gas limit, more than enough for simple transactions
  };
}

export async function approveIssuer(wallet: string, name: string, trustScore: number): Promise<string> {
  const contract = await getContract();
  const overrides = await getGasOverrides();
  const tx = await contract.approveIssuer(wallet, name, trustScore, overrides);
  const receipt: TransactionReceipt = await tx.wait();
  return receipt.hash;
}
