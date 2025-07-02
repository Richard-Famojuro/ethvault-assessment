//this script links SimpleUSDTVault with the mockStrategy vault
import { ethers } from "hardhat";

async function main() {
  const VAULT_ADDRESS = "0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA"; // ✅ New Vault
  const STRATEGY_VAULT = "0x27fe20D0C51d69F801f44247aE9d2d981323aDf3"; // ✅ Existing MockStrategyVault

  const vault = await ethers.getContractAt("SimpleUSDTVault", VAULT_ADDRESS);
  const tx = await vault.setStrategyVault(STRATEGY_VAULT);
  await tx.wait();

  console.log("✅ Strategy vault successfully linked.");
}

main().catch((error) => {
  console.error("❌ Error linking strategy vault:", error);
  process.exitCode = 1;
});

