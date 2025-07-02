import { ethers } from "hardhat";

async function main() {
  const signer = (await ethers.getSigners())[0];

  const USDT_ADDRESS = "0x5B0154B16f5A220214234efc65DF819eEDef34f9"; // ✅ MockUSDT
  const VAULT_ADDRESS = "0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA"; // ✅ New Vault

  const usdt = await ethers.getContractAt("MockUSDT", USDT_ADDRESS);
  const vault = await ethers.getContractAt("SimpleUSDTVault", VAULT_ADDRESS);

  const amount = ethers.parseUnits("100", 6); // 100 USDT

  // Mint USDT if needed
  const balance = await usdt.balanceOf(signer.address);
  if (balance < amount) {
    const mintTx = await usdt.mint(signer.address, amount);
    await mintTx.wait();
    console.log(`✅ Minted ${amount} USDT`);
  }

  // Approve vault
  const approveTx = await usdt.approve(VAULT_ADDRESS, amount);
  await approveTx.wait();
  console.log("✅ Approved vault");

  // Deposit
  const depositTx = await vault.deposit(amount);
  await depositTx.wait();
  console.log("✅ Deposited to vault");
}

main().catch((err) => {
  console.error("❌ Error funding vault:", err);
  process.exit(1);
});
