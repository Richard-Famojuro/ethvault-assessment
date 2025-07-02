//Here’s a script to whitelist your MockStrategyVault (0x27fe20D0C51d69F801f44247aE9d2d981323aDf3):

import { ethers } from "hardhat";

async function main() {
  const managerAddress = "0x36A22bFf2083583EA40EC9e64b47a7dA415BC612"; // VaultManager
  const strategyAddress = "0x27fe20D0C51d69F801f44247aE9d2d981323aDf3"; // MockStrategyVault

  const manager = await ethers.getContractAt("VaultManager", managerAddress);
  const tx = await manager.whitelistVault(strategyAddress, true);
  await tx.wait();

  console.log("✅ Strategy vault whitelisted.");
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
