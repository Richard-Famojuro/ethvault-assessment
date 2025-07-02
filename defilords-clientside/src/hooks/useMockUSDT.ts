// src/hooks/useMockUSDT.ts
import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import MockUSDTABI from '@/abi/MockUSDT.json';

const MOCK_USDT_ADDRESS = '0x5B0154B16f5A220214234efc65DF819eEDef34f9'; // Replace if redeployed

export function useMockUSDT(provider: ethers.BrowserProvider | null, account: string | null) {
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  useEffect(() => {
    const setup = async () => {
      if (provider && account) {
        const signer = await provider.getSigner(account);
        const mockUSDT = new ethers.Contract(MOCK_USDT_ADDRESS, MockUSDTABI, signer);
        setContract(mockUSDT);
      }
    };
    setup();
  }, [provider, account]);

  const approveVault = async (vaultAddress: string, amount: string) => {
    if (!contract) return;
    const tx = await contract.approve(vaultAddress, ethers.parseUnits(amount, 6));
    await tx.wait();
    console.log('✅ Approved vault');
  };

  const balanceOf = async () => {
    if (!contract || !account) return '0';
    const balance = await contract.balanceOf(account);
    return ethers.formatUnits(balance, 6);
  };

  const mintUSDT = async (amount: string) => {
    if (!contract || !account) return;
    const tx = await contract.mint(account, ethers.parseUnits(amount, 6));
    await tx.wait();
    console.log('✅ Minted USDT');
  };

  return {
    approveVault,
    balanceOf,
    mintUSDT,
    contract,
  };
}
