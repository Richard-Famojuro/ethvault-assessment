'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useMetaMask } from '@/hooks/useMetamask';
import { useRouter } from 'next/navigation';



export default function AdminLayout({ children }: { children: ReactNode }) {
  const { account, connectWallet } = useMetaMask();
  const router = useRouter();
  const [checkedAccess, setCheckedAccess] = useState(false);

  useEffect(() => {
    if (!account) {
      connectWallet();
    } else if (account.toLowerCase() !== process.env.NEXT_PUBLIC_ADMIN_ADDRESS!.toLowerCase()) {
      alert('🚫 Access denied: Admins only');
      router.push('/');
    } else {
      setCheckedAccess(true);
    }
  }, [account]);

  return (
    <div className="min-h-screen bg-gray-100 text-black">
      <header className="p-4 bg-black text-white text-lg font-bold flex justify-between items-center">
        <span>Defilord Admin Dashboard</span>
        {!account ? (
          <button
            onClick={connectWallet}
            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
          >
            Connect Wallet
          </button>
        ) : (
          <span className="text-sm text-gray-300">
            Connected: {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        )}
      </header>

      <main className="p-6">
        {!account ? (
          <p>Please connect your wallet to access admin features.</p>
        ) : !checkedAccess ? (
          <p>Verifying access...</p>
        ) : (
          children
        )}
      </main>
    </div>
  );
}
