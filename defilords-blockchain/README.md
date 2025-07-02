# 🛠️ Defilords Blockchain (Smart Contract Layer)

This repository contains the smart contract infrastructure for [Defilords DAO](https://defilords.com), a permissionless decentralized finance protocol focused on:

- 📥 **Collateral-free Lending Protocol**: Earn or borrow crypto at fixed APYs without putting up traditional collateral.
- 📈 **Tiered Investment Strategies**: Choose from 3 tiers of automated DeFi strategies (20% APY, 50% APY, and VIP).
- 🧠 **Automated Crypto Education**: New users are onboarded through a structured, interactive learning path built into the Defilords dApp.
- 🔐 **Anonymous & Secure**: Designed with privacy, smart contract transparency, and automation at the core.

---

## 📁 Folder Structure

```
contracts/           # Solidity contracts (LendingPool, VaultManager, etc.)
scripts/             # Deployment and config scripts
test/                # Mocha + Chai unit tests
ignition/            # Optional: advanced deployment pipeline (if used)
hardhat.config.ts    # Hardhat project configuration
```

---

## 🚀 Getting Started

### 🔧 Prerequisites

- Node.js `v18+`
- npm or yarn
- Hardhat

### 📦 Install Dependencies

```bash
npm install
```

### 🔨 Compile Contracts

```bash
npx hardhat compile
```

### 🧪 Run Tests

```bash
npx hardhat test
```

---

## 🔗 Deployment

You can deploy contracts to any EVM-compatible chain.

### 🧰 Example Deployment (Sepolia)

1. Add `.env` file:

```bash
SEPOLIA_RPC_URL="https://sepolia.infura.io/v3/YOUR_INFURA_KEY"
PRIVATE_KEY="your-wallet-private-key"
```

2. Deploy:

```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

---

## 🧱 Contracts Overview

| Contract | Description |
|----------|-------------|
| `LendingPool.sol` | Fixed-rate lending and borrowing logic |
| `VaultManager.sol` | Routes user funds into selected yield strategies |
| `AccessFeeModule.sol` | Manages crypto fee collection for tiered access |
| `EducationAccess.sol` | (Planned) Smart module for token-gated learning access |

---

## 🎓 Education & Learning System

Defilords includes an **automated onboarding flow** for new users. After paying a one-time access fee, users receive:

- Intro lessons on DeFi fundamentals
- Strategy explanations (20%, 50%, VIP)
- A guided tour of the dashboard
- Community resources and walkthroughs

---

## 💸 Investment Arms & Strategy Access

| Tier | Description | APY (Est.) | Risk Level |
|------|-------------|------------|------------|
| Tier 1 | Basic strategy pool (e.g. stablecoin staking) | ~20% | Low |
| Tier 2 | Enhanced strategies (liquidity pairs, leveraged vaults) | ~50% | Medium |
| VIP | Advanced investment logic + dynamic risk tools | Variable | Medium–High |

Users gain access by paying in crypto. Fee refund guarantees apply if performance fails net of admin fees.

---

## 📜 License

MIT License © Defilords DAO

---

## 📫 Contact & Contributors

- Twitter: [@defilords](https://twitter.com/defilords)
- Email: **admindefylords@protonmail.com**
