import { ethers } from "hardhat";

async function main() {
  const VAULT_ADDRESS = "0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA"; // ✅ New Vault

  const vault = await ethers.getContractAt("SimpleUSDTVault", VAULT_ADDRESS);

  const amount = ethers.parseUnits("70", 6); // Adjust based on reserve ratio
  const tx = await vault.transferToStrategyVault(amount);
  await tx.wait();

  console.log("✅ Transferred to strategy vault");
}

main().catch((err) => {
  console.error("❌ Transfer failed:", err);
  process.exit(1);
});
