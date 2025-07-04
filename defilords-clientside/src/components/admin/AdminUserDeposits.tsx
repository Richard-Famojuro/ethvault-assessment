'use client';

import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';
import { useMetaMask } from '@/hooks/useMetamask';
import Button from '../Button';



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
      const vault = new ethers.Contract(process.env.NEXT_PUBLIC_VAULT_ADDRESS!, VaultABI, signer);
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
      <section className="w-full flex flex-col lg:gap-6 md:gap-5 gap-4 p-4 rounded-xl bg-white/10 border border-gray-700">
      <h2 className="text-xl font-semibold">User Deposit History</h2>

      <div className='w-full flex flex-col gap-4 p-4 mt-12 border border-gray-700 rounded-xl bg-gray-200/10 md:text-sm text-xs'>
               <input
                type="text"
                value={userAddress}
                onChange={(e) => setUserAddress(e.target.value)}
                placeholder="Enter wallet address"
                className="outline-none w-full border p-3 font-medium rounded-lg transition lg:text-sm text-xs text-[var(--grey)] placeholder-white/80 focus:text-white focus:border-indigo-700 bg-white/10 whitespace-nowrap border-gray-700"
            />
            <Button
                  type="button"
                    onClick={loadDeposits}
                  className={`border-gray-700 rounded-xl bg-[var(--primary)]/80 hover:bg-[var(--primary)]/60`}
              >
                 Load Deposits
              </Button>
              {status && <p className="text-sm">{status}</p>}
            </div>

      {deposits.length > 0 ? (
        <div className="overflow-hidden rounded-xl bg-white/10 border border-gray-700">
                <table className="min-w-full divide-y divide-[var(--background)]">
                    <thead className='bg-[var(--primary)]/30'>
            <tr>
              <th className="py-2 px-4 text-left">Amount</th>
              <th className="py-2 px-4 text-left">Timestamp</th>
              <th className="py-2 px-4 text-left">Withdrawn</th>
            </tr>
          </thead>
          <tbody>
            {deposits.map((d, i) => (
              <tr key={i} className="border-t border-gray-700 text-sm">
                <td className="py-2 px-4">{ethers.formatUnits(d.amount, 6)} USDT</td>
                <td className="py-2 px-4">
                  {new Date(Number(d.timestamp) * 1000).toLocaleString()}
                </td>
                <td className="py-2 px-4">{d.withdrawn ? '✅ Yes' : '❌ No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      ) : (
        status.includes('Loaded') && <p className="text-gray-400">No deposits found.</p>
      )}
    </section>
  );
}
