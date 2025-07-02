import { ethers } from "hardhat";

async function main() {
  const signer = (await ethers.getSigners())[0];

  const USDT_ADDRESS = "0x5B0154B16f5A220214234efc65DF819eEDef34f9";
  const VAULT_ADDRESS = "0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA";

  const usdt = await ethers.getContractAt("MockUSDT", USDT_ADDRESS);
  const vault = await ethers.getContractAt("SimpleUSDTVault", VAULT_ADDRESS);

  const amount = ethers.parseUnits("100", 6);

  // ✅ Mint USDT to signer if needed
  const balance = await usdt.balanceOf(signer.address);
  if (balance < amount) {
    const mintTx = await usdt.mint(signer.address, amount);
    await mintTx.wait();
    console.log(`✅ Minted ${amount} mUSDT`);
  }

  // ✅ Approve vault
  const approveTx = await usdt.approve(VAULT_ADDRESS, amount);
  await approveTx.wait();
  console.log("✅ Approved vault to spend USDT");

  // ✅ Deposit to vault
  const depositTx = await vault.deposit(amount);
  await depositTx.wait();
  console.log("✅ Deposited to vault");

  // 🔄 Simulate time passing
  console.log("⏳ Advancing time by 8 days...");
  await ethers.provider.send("evm_increaseTime", [8 * 24 * 60 * 60]);
  await ethers.provider.send("evm_mine", []);

  // ✅ Withdraw from vault
  const withdrawTx = await vault.withdraw(0);
  await withdrawTx.wait();
  console.log("✅ Withdrawn with interest");
}

main().catch((err) => {
  console.error("❌ Error in test flow:", err);
  process.exit(1);
});
