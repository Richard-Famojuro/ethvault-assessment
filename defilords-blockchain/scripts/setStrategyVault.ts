import { ethers } from "hardhat";

async function main() {
  const VAULT_ADDRESS = "0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA"; // your SimpleUSDTVault
  const STRATEGY_VAULT = "0xA346c2839f63ff4925C0A555865c61c10774Ab21"; // ✅ NEW MockStrategyVault

  const vault = await ethers.getContractAt("SimpleUSDTVault", VAULT_ADDRESS);
  const tx = await vault.setStrategyVault(STRATEGY_VAULT);
  await tx.wait();

  console.log("✅ Strategy vault re-linked successfully!");
}

main().catch((error) => {
  console.error("❌ Error linking strategy vault:", error);
  process.exitCode = 1;
});
