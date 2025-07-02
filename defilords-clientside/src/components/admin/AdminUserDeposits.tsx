'use client';

import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';
import { useMetaMask } from '@/hooks/useMetaMask';

const VAULT_ADDRESS = '0xB5e5cd413B6bDBD045E17FF73F0548cafe266EAA';

export default function AdminUserDeposits() {
  const { account, provider, connectWallet } = useMetaMask();
  const [userAddress, setUserAddress] = useState('');
  const [deposits, setDeposits] = useState<any[]>([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (account) setUserAddress(account);
  }, [account]);

  const isValidAddress = (addr: string) => ethers.isAddress(addr);

  const loadDeposits = async () => {
    if (!provider || !isValidAddress(userAddress)) {
      setStatus('⚠️ Please connect wallet and input a valid address.');
      setDeposits([]);
      return;
    }
    try {
      setStatus('⏳ Fetching deposits...');
      const signer = await provider.getSigner();
      const vault = new ethers.Contract(VAULT_ADDRESS, VaultABI, signer);
      const data = await vault.getUserDeposits(userAddress);
      setDeposits(data);
      setStatus(`✅ Loaded ${data.length} deposit(s).`);
    } catch (error) {
      console.error(error);
      setDeposits([]);
      setStatus('❌ Failed to fetch deposits.');
    }
  };

  return (
    <div className="p-6 bg-zinc-900 text-white rounded-lg shadow max-w-3xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">User Deposit History</h2>
        {!account && (
          <button
            onClick={connectWallet}
            className="bg-green-600 px-3 py-2 rounded hover:bg-green-700"
          >
            Connect Wallet
          </button>
        )}
      </div>

      <div className="flex items-center mb-4">
        <input
          type="text"
          value={userAddress}
          onChange={(e) => setUserAddress(e.target.value)}
          className="text-black px-4 py-2 rounded border w-full mr-4"
          placeholder="Enter wallet address"
        />
        <button
          onClick={loadDeposits}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Load Deposits
        </button>
      </div>

      {status && <p className="text-sm mb-4">{status}</p>}

      {deposits.length > 0 ? (
        <table className="w-full border border-gray-700 text-sm">
          <thead className="bg-gray-800">
            <tr>
              <th className="py-2 px-4 text-left">Amount</th>
              <th className="py-2 px-4 text-left">Timestamp</th>
              <th className="py-2 px-4 text-left">Withdrawn</th>
            </tr>
          </thead>
          <tbody>
            {deposits.map((d, i) => (
              <tr key={i} className="border-t border-gray-700">
                <td className="py-2 px-4">{ethers.formatUnits(d.amount, 6)} USDT</td>
                <td className="py-2 px-4">
                  {new Date(Number(d.timestamp) * 1000).toLocaleString()}
                </td>
                <td className="py-2 px-4">{d.withdrawn ? '✅ Yes' : '❌ No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        status.includes('Loaded') && <p className="text-gray-400">No deposits found.</p>
      )}
    </div>
  );
}
