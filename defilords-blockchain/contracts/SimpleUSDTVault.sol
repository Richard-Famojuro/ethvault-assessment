// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

interface IStrategyVault {
    function depositUSDT(uint256 amount) external;
    function withdraw(uint256 amount) external;
}

contract SimpleUSDTVault is Ownable, ReentrancyGuard, Pausable {
    IERC20 public immutable usdt;
    address public strategyVault;

    uint256 public fixedAPY = 10; // 10% annual
    uint256 public lockPeriod = 7 days;
    uint256 public reserveRatio = 30; // 30% reserve

    struct DepositInfo {
        uint256 amount;
        uint256 timestamp;
        bool withdrawn;
    }

    mapping(address => DepositInfo[]) public userDeposits;

    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount, uint256 interest);
    event StrategyVaultUpdated(address newVault);
    event ReserveRatioUpdated(uint256 newRatio);
    event LockPeriodUpdated(uint256 newPeriod);
    event FixedAPYUpdated(uint256 newAPY);
    event TransferredToStrategy(address indexed vault, uint256 amount);

    constructor(address _usdt) {
        require(_usdt != address(0), "Invalid USDT address");
        usdt = IERC20(_usdt);
    }

    // ========== Admin Controls ==========

    function setStrategyVault(address _vault) external onlyOwner {
        require(_vault != address(0), "Invalid vault");
        strategyVault = _vault;
        emit StrategyVaultUpdated(_vault);
    }

    function setReserveRatio(uint256 _ratio) external onlyOwner {
        require(_ratio <= 100, "Ratio must be 0-100");
        reserveRatio = _ratio;
        emit ReserveRatioUpdated(_ratio);
    }

    function setLockPeriod(uint256 _seconds) external onlyOwner {
        lockPeriod = _seconds;
        emit LockPeriodUpdated(_seconds);
    }

    function setFixedAPY(uint256 _apy) external onlyOwner {
        fixedAPY = _apy;
        emit FixedAPYUpdated(_apy);
    }

    // ========== Core User Functions ==========

    function deposit(uint256 amount) external nonReentrant whenNotPaused {
        require(amount > 0, "Amount must be > 0");
        require(usdt.transferFrom(msg.sender, address(this), amount), "Transfer failed");

        userDeposits[msg.sender].push(DepositInfo({
            amount: amount,
            timestamp: block.timestamp,
            withdrawn: false
        }));

        emit Deposited(msg.sender, amount);
    }

    function withdraw(uint256 depositIndex) external nonReentrant whenNotPaused {
        require(depositIndex < userDeposits[msg.sender].length, "Invalid index");

        DepositInfo storage userDeposit = userDeposits[msg.sender][depositIndex];
        require(!userDeposit.withdrawn, "Already withdrawn");
        require(block.timestamp >= userDeposit.timestamp + lockPeriod, "Still locked");

        uint256 principal = userDeposit.amount;
        uint256 timeHeld = block.timestamp - userDeposit.timestamp;
        uint256 interest = (principal * fixedAPY * timeHeld) / (100 * 365 days);

        userDeposit.withdrawn = true;
        require(usdt.transfer(msg.sender, principal + interest), "Withdraw failed");

        emit Withdrawn(msg.sender, principal, interest);
    }

    // ========== Strategy Vault Transfer ==========

    function transferToStrategyVault(uint256 amount) external onlyOwner nonReentrant {
        require(strategyVault != address(0), "Vault not set");

        uint256 maxAllocatable = (getVaultBalance() * (100 - reserveRatio)) / 100;
        require(amount <= maxAllocatable, "Exceeds allocatable amount");

        // ✅ Approve and transfer
        require(usdt.approve(strategyVault, amount), "Approve failed");
        require(usdt.transfer(strategyVault, amount), "Transfer failed");

        IStrategyVault(strategyVault).depositUSDT(amount);
        emit TransferredToStrategy(strategyVault, amount);
    }

    // ========== Views ==========

    function getVaultBalance() public view returns (uint256) {
        return usdt.balanceOf(address(this));
    }

    function getUserDeposits(address user) external view returns (DepositInfo[] memory) {
        return userDeposits[user];
    }

    // ========== Emergency Controls ==========

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }
}
