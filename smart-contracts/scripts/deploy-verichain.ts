import { network } from "hardhat";

async function main() {
  const { ethers } = await network.create({ network: "vcnPolygon", chainType: "l1" });

  console.log("Deploying IssuerRegistry...");
  const IssuerRegistry = await ethers.getContractFactory("IssuerRegistry");
  const issuerRegistry = await IssuerRegistry.deploy();
  await issuerRegistry.waitForDeployment();
  const issuerAddress = await issuerRegistry.getAddress();
  console.log("IssuerRegistry deployed to:", issuerAddress);

  console.log("Deploying IdentityRegistry...");
  const IdentityRegistry = await ethers.getContractFactory("IdentityRegistry");
  const identityRegistry = await IdentityRegistry.deploy();
  await identityRegistry.waitForDeployment();
  const identityAddress = await identityRegistry.getAddress();
  console.log("IdentityRegistry deployed to:", identityAddress);

  console.log("Deploying CredentialRegistry...");
  const CredentialRegistry = await ethers.getContractFactory("CredentialRegistry");
  const credentialRegistry = await CredentialRegistry.deploy(issuerAddress);
  await credentialRegistry.waitForDeployment();
  const credentialAddress = await credentialRegistry.getAddress();
  console.log("CredentialRegistry deployed to:", credentialAddress);

  console.log("\n=== Deployment Summary ===");
  console.log(`IssuerRegistry:     ${issuerAddress}`);
  console.log(`IdentityRegistry:  ${identityAddress}`);
  console.log(`CredentialRegistry: ${credentialAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
