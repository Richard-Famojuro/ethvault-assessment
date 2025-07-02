'use client';

import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';
import MockUSDTABI from '@/abi/MockUSDT.json';
import { useMetaMask } from '@/hooks/useMetaMask';

const VAULT_ADDRESS = '0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA';
const STRATEGY_VAULT_ADDRESS = '0x27fe20D0C51d69F801f44247aE9d2d981323aDf3';
const USDT_ADDRESS = '0x5B0154B16f5A220214234efc65DF819eEDef34f9';

export default function AdminVaultActions() {
  const { account, provider, connectWallet } = useMetaMask();
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');
  const [simpleVaultBalance, setSimpleVaultBalance] = useState<string | null>(null);
  const [strategyVaultBalance, setStrategyVaultBalance] = useState<string | null>(null);

  const fetchBalances = async () => {
    try {
      if (!provider) return;
      const signer = await provider.getSigner();
      const usdt = new ethers.Contract(USDT_ADDRESS, MockUSDTABI, signer);

      const [vaultBal, strategyBal] = await Promise.all([
        usdt.balanceOf(VAULT_ADDRESS),
        usdt.balanceOf(STRATEGY_VAULT_ADDRESS),
      ]);

      setSimpleVaultBalance(ethers.formatUnits(vaultBal, 6));
      setStrategyVaultBalance(ethers.formatUnits(strategyBal, 6));
    } catch (err) {
      console.error('Failed to fetch balances:', err);
      setSimpleVaultBalance('Error');
      setStrategyVaultBalance('Error');
    }
  };

  useEffect(() => {
    fetchBalances();
  }, [provider]);

  const handleTransfer = async () => {
    if (!provider || !account) {
      setStatus('Please connect your wallet.');
      return;
    }

    try {
      setStatus('⏳ Initiating transfer...');
      const signer = await provider.getSigner();
      const vault = new ethers.Contract(VAULT_ADDRESS, VaultABI, signer);
      const parsedAmount = ethers.parseUnits(amount, 6);

      const tx = await vault.transferToStrategyVault(parsedAmount);
      await tx.wait();

      setStatus('✅ Funds transferred to strategy vault.');
      await fetchBalances();
    } catch (error) {
      console.error(error);
      setStatus('❌ Transfer failed. Check console.');
    }
  };

  return (
    <div className="p-6 bg-zinc-900 text-white rounded-lg shadow max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Admin Vault Controls</h2>
        {!account ? (
          <button
            onClick={connectWallet}
            className="bg-green-600 px-3 py-2 rounded hover:bg-green-700"
          >
            Connect Wallet
          </button>
        ) : (
          <span className="text-sm text-gray-300">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        )}
      </div>

      <div className="text-sm mb-4">
        <p>
          <strong>SimpleUSDTVault:</strong>{' '}
          <span className="text-green-400">
            {simpleVaultBalance !== null ? `${simpleVaultBalance} USDT` : 'Loading...'}
          </span>
          <br />
          <span className="text-xs text-gray-400">Address: {VAULT_ADDRESS}</span>
        </p>
        <p className="mt-2">
          <strong>MockStrategyVault:</strong>{' '}
          <span className="text-yellow-400">
            {strategyVaultBalance !== null ? `${strategyVaultBalance} USDT` : 'Loading...'}
          </span>
          <br />
          <span className="text-xs text-gray-400">Address: {STRATEGY_VAULT_ADDRESS}</span>
        </p>
      </div>

      <input
        type="number"
        placeholder="Amount to transfer"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="text-black px-4 py-2 mr-4 rounded border w-full mb-3"
      />

      <button
        onClick={handleTransfer}
        className="bg-purple-600 px-5 py-2 w-full rounded hover:bg-purple-700"
      >
        Transfer to Strategy Vault
      </button>

      {status && <p className="mt-4 text-sm">{status}</p>}
    </div>
  );
}
