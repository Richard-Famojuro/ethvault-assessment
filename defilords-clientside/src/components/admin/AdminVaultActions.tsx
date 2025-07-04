'use client';

import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';
import MockUSDTABI from '@/abi/MockUSDT.json';
import { useMetaMask } from '@/hooks/useMetamask';
import Button from '../Button';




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
      const usdt = new ethers.Contract(process.env.NEXT_PUBLIC_USDT_ADDRESS!, MockUSDTABI, signer);

      const [vaultBal, strategyBal] = await Promise.all([
        usdt.balanceOf(process.env.NEXT_PUBLIC_VAULT_ADDRESS!),
        usdt.balanceOf(process.env.NEXT_PUBLIC_STRATEGY_VAULT_ADDRESS),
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
      const vault = new ethers.Contract(process.env.NEXT_PUBLIC_VAULT_ADDRESS!, VaultABI, signer);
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
   <section className="w-full flex flex-col lg:gap-6 md:gap-5 gap-4 p-4 rounded-xl bg-white/10 border border-gray-700">
      <h2 className="text-xl font-semibold">Admin Vault Controls</h2>

      <div className="flex flex-col gap-8">
        <div className='flex flex-col gap-2'>
          <p className='space-x-2'>
            <span className='text-lg font-semibold'>SimpleUSDTVault:</span>
            <span className="text-[var(--greens)]">{simpleVaultBalance !== null ? `${simpleVaultBalance} USDT` : 'Loading...'}</span>
          </p>
          <p className="text-[var(--grey)] text-sm">Address: {process.env.NEXT_PUBLIC_VAULT_ADDRESS!}</p>
        </div>

        <div className="flex flex-col gap-2">
          <p className='space-x-2'>
            <span className='text-lg font-semibold'>MockStrategyVault:</span>
            <span className="text-[var(--solar)]">
            {strategyVaultBalance !== null ? `${strategyVaultBalance} USDT` : 'Loading...'}
          </span>
          </p>
          <p className="text-[var(--grey)] text-sm">Address: {process.env.NEXT_PUBLIC_STRATEGY_VAULT_ADDRESS}</p>
        </div>
      </div>

         <div className='w-full flex flex-col gap-4 p-4 mt-12 border border-gray-700 rounded-xl bg-gray-200/10 md:text-sm text-xs'>
               <input
                type="number"
                placeholder="Amount to transfer"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="outline-none w-full border p-3 font-medium rounded-lg transition lg:text-sm text-xs text-[var(--grey)] placeholder-white/80 focus:text-white focus:border-indigo-700 bg-white/10 whitespace-nowrap border-gray-700"
            />
            <Button
                  type="button"
                  onClick={handleTransfer}
                  className={`border-gray-700 rounded-xl bg-[var(--primary)]/80 hover:bg-[var(--primary)]/60`}
              >
               Transfer to Strategy Vault
              </Button>
              {status && <p className="text-sm">{status}</p>}
            </div>
    </section>
  );
}
