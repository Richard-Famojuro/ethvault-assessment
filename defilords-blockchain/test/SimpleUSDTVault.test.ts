import { expect } from "chai";
import { ethers } from "hardhat";
import { SimpleUSDTVault, MockUSDT, MockStrategyVault } from "../typechain-types";
import { Signer } from "ethers";

describe("SimpleUSDTVault", function () {
  let vault: SimpleUSDTVault;
  let usdt: MockUSDT;
  let strategy: MockStrategyVault;
  let owner: Signer, user: Signer, other: Signer;
  let userAddress: string;

  beforeEach(async function () {
    [owner, user, other] = await ethers.getSigners();
    userAddress = await user.getAddress();

    // Deploy mock USDT (no constructor args)
    const USDT = await ethers.getContractFactory("MockUSDT");
    usdt = await USDT.deploy();
    await usdt.mint(userAddress, ethers.parseUnits("1000", 6));

    // Deploy SimpleUSDTVault
    const Vault = await ethers.getContractFactory("SimpleUSDTVault");
    vault = await Vault.deploy(await usdt.getAddress());

    // Deploy mock strategy vault
    const Strategy = await ethers.getContractFactory("MockStrategyVault");
    strategy = await Strategy.deploy(await usdt.getAddress());

    // Link strategy vault
    await vault.connect(owner).setStrategyVault(await strategy.getAddress());
  });

  it("should allow deposit", async () => {
    await usdt.connect(user).approve(vault.getAddress(), ethers.parseUnits("100", 6));
    await vault.connect(user).deposit(ethers.parseUnits("100", 6));
    const deposits = await vault.getUserDeposits(userAddress);
    expect(deposits[0].amount).to.equal(ethers.parseUnits("100", 6));
  });

  it("should not allow withdrawal before lock", async () => {
    await usdt.connect(user).approve(vault.getAddress(), ethers.parseUnits("100", 6));
    await vault.connect(user).deposit(ethers.parseUnits("100", 6));
    await expect(vault.connect(user).withdraw(0)).to.be.revertedWith("Still locked");
  });

  it("should allow withdrawal after lock", async () => {
    await usdt.connect(user).approve(vault.getAddress(), ethers.parseUnits("100", 6));
    await vault.connect(user).deposit(ethers.parseUnits("100", 6));

    await ethers.provider.send("evm_increaseTime", [8 * 24 * 60 * 60]); // 8 days
    await ethers.provider.send("evm_mine", []);

    const balanceBefore = await usdt.balanceOf(userAddress);
    await vault.connect(user).withdraw(0);
    const balanceAfter = await usdt.balanceOf(userAddress);

    expect(balanceAfter).to.be.gt(balanceBefore); // Includes interest
  });

  it("should only allow owner to set strategy vault", async () => {
    await expect(
      vault.connect(user).setStrategyVault(await strategy.getAddress())
    ).to.be.revertedWith("Ownable: caller is not the owner");
  });

  it("should allow transfer to strategy vault respecting reserve", async () => {
    await usdt.connect(user).approve(vault.getAddress(), ethers.parseUnits("100", 6));
    await vault.connect(user).deposit(ethers.parseUnits("100", 6));

    await vault.connect(owner).transferToStrategyVault(ethers.parseUnits("70", 6));
    const strategyBalance = await usdt.balanceOf(await strategy.getAddress());
    expect(strategyBalance).to.equal(ethers.parseUnits("70", 6));
  });

  it("should pause and unpause contract", async () => {
    await vault.connect(owner).pause();
    await expect(vault.connect(user).deposit(ethers.parseUnits("50", 6))).to.be.revertedWith("Pausable: paused");

    await vault.connect(owner).unpause();
    await usdt.connect(user).approve(vault.getAddress(), ethers.parseUnits("50", 6));
    await vault.connect(user).deposit(ethers.parseUnits("50", 6));
  });
});
