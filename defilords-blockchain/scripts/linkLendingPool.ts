//Link the lending pool (SimpleUSDTVault) to the VaultManager
import { ethers } from "hardhat";

async function main() {
  const managerAddress = "0x36A22bFf2083583EA40EC9e64b47a7dA415BC612"; // VaultManager
  const lendingVault = "0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA"; // SimpleUSDTVault

  const manager = await ethers.getContractAt("VaultManager", managerAddress);
  const tx = await manager.setLendingPool(lendingVault);
  await tx.wait();

  console.log("✅ Lending pool linked to VaultManager.");
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
