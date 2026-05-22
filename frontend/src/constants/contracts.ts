export const CONTRACTS = {
  registry: "0xB687a1AB64D2f8fc4023954eE253790543AE08cE",
} as const;

export const NETWORK = {
  name: "Polygon Amoy",
  chainId: 80002,
  rpcUrl: process.env.NEXT_PUBLIC_RPC_URL || "https://rpc-amoy.polygon.technology",
} as const;

export const ABI_PATH = "/abis/VeriChainRegistry.json";
