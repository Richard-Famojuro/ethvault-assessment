import { ethers } from "hardhat";

async function main() {
  const USDT_ADDRESS = "0x5B0154B16f5A220214234efc65DF819eEDef34f9"; // ✅ New MockUSDT

  if (!ethers.isAddress(USDT_ADDRESS)) {
    throw new Error("❌ Invalid USDT address");
  }

  const [deployer] = await ethers.getSigners();
  console.log("🚀 Deploying MockStrategyVault from:", deployer.address);

  const Strategy = await ethers.getContractFactory("MockStrategyVault");
  const strategy = await Strategy.deploy(USDT_ADDRESS);
  await strategy.waitForDeployment();

  const deployedAddress = await strategy.getAddress();
  console.log(`✅ MockStrategyVault deployed to: ${deployedAddress}`);
}

main().catch((err) => {
  console.error("❌ Deployment error:", err);
  process.exit(1);
});
