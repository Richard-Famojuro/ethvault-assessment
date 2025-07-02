//this scripts deploys VaultManager.sol
import { ethers } from "hardhat";

async function main() {
  const USDT_ADDRESS = "0x5B0154B16f5A220214234efc65DF819eEDef34f9"; // ✅ MockUSDT on Sepolia
  const [deployer] = await ethers.getSigners();

  const VaultManager = await ethers.getContractFactory("VaultManager");
  const manager = await VaultManager.deploy(USDT_ADDRESS, deployer.address);

  await manager.waitForDeployment();
  const managerAddress = await manager.getAddress();

  console.log("✅ Deployed VaultManager to:", managerAddress);
}

main().catch((err) => {
  console.error("❌ Deployment error:", err);
  process.exit(1);
});
