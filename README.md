# 🛡️ Defilord Protocol

**Borrow, lend, and invest crypto with fixed-interest mechanics built on smart contracts.**

This monorepo contains both the smart contracts (blockchain logic) and the frontend interface for interacting with the Defilord lending protocol.

---

## 📁 Project Structure

```
Defilord/
├── defilords-blockchain/      # Hardhat contracts & deployment scripts
├── Defilords-clientside/      # Next.js 15 frontend with Ethers v6 integration
├── README.md                  # Project overview
```

---

## 🚀 Getting Started

### 1. Clone the Repo

```bash
git clone https://github.com/Defilord-DAO/defilord-protocol.git
cd defilord-protocol
```

---

## 🔧 Smart Contracts (`defilords-blockchain`)

### 📦 Install Dependencies

```bash
cd defilords-blockchain
npm install
```

### 🛠 Deploy to Sepolia

1. Create a `.env` file in the `defilords-blockchain/` folder:

```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
PRIVATE_KEY=your_wallet_private_key_without_0x
```

2. Run the deployment script:

```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

This will deploy VaultManager and LendingPoolCore, and transfer ownership.

---

## 🌐 Frontend (`Defilords-clientside`)

### 📦 Install Dependencies

```bash
cd ../Defilords-clientside
npm install
```

### 🧪 Run Locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### 🔌 Features

- ✅ MetaMask wallet connection (Ethers v6)
- ✅ Smart contract interaction (deposit, connect, etc.)
- 🔜 Borrow, repay, and withdraw
- 🔜 Display user balances and pool stats
- 🔜 Gasless execution & automation layers (future)

---

## 🛠 Dev Tools Used

- [Hardhat](https://hardhat.org/) + TypeScript for smart contract development
- [Next.js 15](https://nextjs.org/) (App Router)
- [Ethers v6](https://docs.ethers.org/v6/)
- [TailwindCSS](https://tailwindcss.com/) for styling
- [Infura](https://infura.io/) for RPC connection
- [TypeScript](https://www.typescriptlang.org/)

---

## 🧠 Future Plans

- StrategyVaults to auto-yield while idle
- Collateral-free borrowing (against passive funds)
- Tiered APY & strategy management
- Token gating with `DEFILORD` governance token

---

## 📜 License

MIT — use this freely, but deploy responsibly.

> Built with love by the Defilord team.
