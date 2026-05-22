import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("VeriChain", (m) => {
  const registry = m.contract("VeriChainRegistry");
  return { registry };
});
