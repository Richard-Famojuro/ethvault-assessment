// Example: src/utils/vault.ts or src/hooks/useVault.ts
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';

const VAULT_ADDRESS = '0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA'; // your deployed vault

export const depositToVault = async (amount: string, signer: ethers.Signer) => {
  const vault = new ethers.Contract(VAULT_ADDRESS, VaultABI, signer);
  const tx = await vault.deposit(ethers.parseUnits(amount, 6));
  await tx.wait();
  console.log('✅ Deposited!');
};
