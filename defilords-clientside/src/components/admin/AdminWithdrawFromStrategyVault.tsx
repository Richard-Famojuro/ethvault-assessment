'use client';

import { useState } from 'react';
import { ethers } from 'ethers';
import StrategyABI from '@/abi/MockStrategyVault.json';
import { useMetaMask } from '@/hooks/useMetamask';

const STRATEGY_VAULT_ADDRESS = '0x27fe20D0C51d69F801f44247aE9d2d981323aDf3';

export default function AdminWithdrawFromStrategyVault() {
  const { account, provider, connectWallet } = useMetaMask();
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');

  const handleWithdraw = async () => {
    if (!provider || !account) {
      setStatus('Please connect your wallet.');
      return;
    }

    try {
      setStatus('⏳ Withdrawing funds...');
      const signer = await provider.getSigner();
      const strategy = new ethers.Contract(STRATEGY_VAULT_ADDRESS, StrategyABI, signer);
      const parsedAmount = ethers.parseUnits(amount, 6); // USDT has 6 decimals

      const tx = await strategy.withdraw(parsedAmount);
      await tx.wait();

      setStatus('✅ Withdrawal successful.');
    } catch (error) {
      console.error(error);
      setStatus('❌ Withdrawal failed. See console.');
    }
  };

  return (
    <div className="p-6 bg-zinc-900 text-white rounded-lg shadow max-w-lg mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4">Withdraw from Strategy Vault</h2>

      {!account ? (
        <button
          onClick={connectWallet}
          className="bg-green-600 px-5 py-2 rounded hover:bg-green-700 w-full"
        >
          Connect Wallet
        </button>
      ) : (
        <>
          <p className="text-sm text-gray-300 mb-3">
            Connected: {account.slice(0, 6)}...{account.slice(-4)}
          </p>

          <input
            type="number"
            placeholder="Amount to withdraw"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-black px-4 py-2 w-full mb-3 rounded border"
          />

          <button
            onClick={handleWithdraw}
            className="bg-red-600 px-5 py-2 w-full rounded hover:bg-red-700"
          >
            Withdraw
          </button>
        </>
      )}

      {status && <p className="mt-4 text-sm">{status}</p>}
    </div>
  );
}
