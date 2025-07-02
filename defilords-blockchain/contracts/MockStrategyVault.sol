// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MockStrategyVault is Ownable {
    IERC20 public usdt;

    event Deposited(address indexed from, uint256 amount);
    event Withdrawn(address indexed to, uint256 amount);

    constructor(address _usdt) {
        require(_usdt != address(0), "Invalid token");
        usdt = IERC20(_usdt);
    }

    // Simulates a strategy receiving USDT
    function depositUSDT(uint256 amount) external {
        require(amount > 0, "Nothing to deposit");
        require(usdt.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        emit Deposited(msg.sender, amount);
    }

    // Allows the owner (your vault contract) to withdraw
    function withdraw(uint256 amount) external onlyOwner {
        require(amount > 0, "Amount must be > 0");
        require(usdt.balanceOf(address(this)) >= amount, "Not enough balance");
        require(usdt.transfer(owner(), amount), "Transfer failed");
        emit Withdrawn(owner(), amount);
    }

    // Useful for testing balance
    function getBalance() external view returns (uint256) {
        return usdt.balanceOf(address(this));
    }
}
