//script to approve VaultManager to spend USDT from your new SimpleUSDTVault
import { ethers } from "hardhat";

async function main() {
  const VAULT_ADDRESS = "PASTE_NEW_VAULT_ADDRESS_HERE"; // <-- Replace with new SimpleUSDTVault address
  const VAULT_MANAGER = "PASTE_VAULT_MANAGER_ADDRESS_HERE"; // <-- Replace with VaultManager address
  const MAX_AMOUNT = ethers.MaxUint256; // Approve max

  const vault = await ethers.getContractAt("SimpleUSDTVault", VAULT_ADDRESS);

  const tx = await vault.approveSpender(VAULT_MANAGER, MAX_AMOUNT);
  await tx.wait();

  console.log(`✅ VaultManager approved to spend USDT on behalf of SimpleUSDTVault`);
}

main().catch((err) => {
  console.error("❌ Error in approveSpender script:", err);
  process.exit(1);
});
//You can skip approveSpender.ts unless you're planning to:

//Introduce VaultManager to manage fund transfers on behalf of the vault, or

//Use external contracts to interact with USDT balances inside SimpleUSDTVault.