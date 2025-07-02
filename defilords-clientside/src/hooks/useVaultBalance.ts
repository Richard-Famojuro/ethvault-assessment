import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';
import StrategyABI from '@/abi/MockStrategyVault.json';

const SIMPLE_VAULT = '0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA';
const STRATEGY_VAULT = '0x27fe20D0C51d69F801f44247aE9d2d981323aDf3';
const USDT_DECIMALS = 6;

export function useVaultBalance(provider: ethers.BrowserProvider | null) {
  const [simpleVaultBalance, setSimpleVaultBalance] = useState('0');
  const [strategyVaultBalance, setStrategyVaultBalance] = useState('0');

  useEffect(() => {
    if (!provider) return;

    const fetchBalances = async () => {
      const signer = await provider.getSigner();
      const vault = new ethers.Contract(SIMPLE_VAULT, VaultABI, signer);
      const strategy = new ethers.Contract(STRATEGY_VAULT, StrategyABI, signer);

      const simpleBalance = await vault.getVaultBalance();
      const strategyBalance = await strategy.getVaultBalance();

      setSimpleVaultBalance(ethers.formatUnits(simpleBalance, USDT_DECIMALS));
      setStrategyVaultBalance(ethers.formatUnits(strategyBalance, USDT_DECIMALS));
    };

    fetchBalances();
  }, [provider]);

  return {
    simpleVaultBalance,
    strategyVaultBalance,
  };
}
