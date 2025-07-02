//this is used to deploy the lendingPoolCore contract on sepolia
import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("\uD83D\uDE80 Deploying LendingPoolCore with:", deployer.address);

  const usdt = "0x46eC72B8e3cEF824e7EFaca761722f99b0374662";
  const vaultManager = "0x8b32530c13e2199E86C291eaa1B6614E95AD5141";

  const LendingPool = await ethers.getContractFactory("LendingPoolCore");
  const lendingPool = await LendingPool.deploy(usdt, vaultManager);
  await lendingPool.waitForDeployment();

  console.log("\u2705 LendingPoolCore deployed to:", lendingPool.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
