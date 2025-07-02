'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ethers } from 'ethers';

declare global {
  interface Window {
    ethereum?: any;
  }
}

type WalletContextType = {
  account: string | null;
  provider: ethers.BrowserProvider | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
};

const WalletContext = createContext<WalletContextType>({
  account: null,
  provider: null,
  connectWallet: async () => {},
  disconnectWallet: () => {},
});

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('MetaMask not detected. Please install it.');
      return;
    }

    const _provider = new ethers.BrowserProvider(window.ethereum);
    setProvider(_provider);

    const accounts = await _provider.send('eth_requestAccounts', []);
    setAccount(accounts[0]);
  };

  const disconnectWallet = () => {
    setAccount(null);
    setProvider(null);
  };

  useEffect(() => {
    if (window.ethereum?.selectedAddress) {
      connectWallet();
    }
  }, []);

  return (
    <WalletContext.Provider value={{ account, provider, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useMetaMask = () => useContext(WalletContext);
