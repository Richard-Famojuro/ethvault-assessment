import { create } from 'zustand';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';

interface metaMaskState {
  account: string | null;
  balance: string | null;
  network: string | null;
  provider: ethers.BrowserProvider | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
}

export const useMetaMask = create<metaMaskState>((set) => ({
  account: null,
  balance: null,
  network: null,
  provider: null,

  connectWallet: async () => {
    try {
      if (!window.ethereum) {
        toast.error('MetaMask not detected. Please install it.');
        return;
      }

      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send('eth_requestAccounts', []);
      const userAccount = accounts[0];
      const balanceBig = await browserProvider.getBalance(userAccount);
      const networkData = await browserProvider.getNetwork();

      set({
        account: userAccount,
        balance: ethers.formatEther(balanceBig).slice(0, 6),
        network: networkData.name,
        provider: browserProvider,
      });

      localStorage.setItem('walletConnected', 'true');
      toast.success('Wallet connected');

      window.ethereum.on('accountsChanged', () => window.location.reload());
      window.ethereum.on('chainChanged', () => window.location.reload());
    } catch (error) {
      toast.error('Failed to connect wallet');
      console.error('MetaMask connection error:', error);
    }
  },

  disconnectWallet: () => {
    set({
      account: null,
      balance: null,
      network: null,
      provider: null,
    });
    localStorage.removeItem('walletConnected');
    toast.success('Wallet disconnected');
  },
}));
