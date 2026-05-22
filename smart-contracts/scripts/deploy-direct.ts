import "dotenv/config";
import fs from "fs";
import path from "path";
import { ethers } from "ethers";

async function main() {
  const rpcUrl = process.env.RPC_URL;
  const privateKey = process.env.PRIVATE_KEY;

  if (!rpcUrl || !privateKey) {
    throw new Error("Missing RPC_URL or PRIVATE_KEY in .env");
  }

  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const signer = new ethers.Wallet(privateKey, provider);

  const networkInfo = await provider.getNetwork();
  console.log("Connected to chain ID:", networkInfo.chainId);
  console.log("Deployer address:", signer.address);
  console.log("Balance:", ethers.formatEther(await provider.getBalance(signer.address)), "MATIC");

  const artifactsDir = path.resolve("artifacts/contracts");

  function loadArtifact(name: string) {
    const artifactPath = path.join(artifactsDir, `${name}.sol`, `${name}.json`);
    const raw = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
    return { abi: raw.abi, bytecode: raw.bytecode };
  }

  const artifact = loadArtifact("VeriChainRegistry");
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, signer);
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const contractAddress = await contract.getAddress();

  console.log("\n=== Deployment Summary ===");
  console.log(`VeriChainRegistry: ${contractAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
