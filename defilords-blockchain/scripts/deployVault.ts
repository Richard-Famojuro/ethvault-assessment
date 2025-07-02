//this scripts deploys SimpleUSDTVault.sol

import { ethers } from "hardhat";

async function main() {
  const USDT_ADDRESS = "0x5B0154B16f5A220214234efc65DF819eEDef34f9"; // New MockUSDT on Sepolia

  const Vault = await ethers.getContractFactory("SimpleUSDTVault");
  const vault = await Vault.deploy(USDT_ADDRESS);

  await vault.waitForDeployment();

  const vaultAddress = await vault.getAddress();
  console.log(`✅ Vault deployed to: ${vaultAddress}`);
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
