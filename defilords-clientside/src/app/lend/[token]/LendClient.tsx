'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { lendData } from '@/data/dashboard/lend';
import { BiArrowBack } from 'react-icons/bi';
import Image from 'next/image';
import Button from '@/components/Button';
import { ethers } from 'ethers';
import VaultABI from '@/abi/SimpleUSDTVault.json';
import MockUSDTABI from '@/abi/MockUSDT.json';
import { useMetaMask } from '@/hooks/useMetamask';

const LendClient = ({ token }: { token: string }) => {
  const router = useRouter();

  const tokenData = lendData.find(
    (item) => item.collateralAsset.symbol.toLowerCase() === token.toLowerCase()
  );

  const { account, provider, connectWallet, disconnectWallet } = useMetaMask();
  const [amount, setAmount] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [usdtBalance, setUsdtBalance] = useState<string>('0');
  const [userDeposit, setUserDeposit] = useState<string>('');

  // Load deposit from localStorage on mount
  useEffect(() => {
    const savedDeposit = localStorage.getItem('userDeposit');
    if (savedDeposit) {
      setUserDeposit(savedDeposit);
    }
  }, []);

  // Fetch USDT balance
  useEffect(() => {
    const fetchBalance = async () => {
      if (provider && account) {
        const signer = await provider.getSigner();
        const usdt = new ethers.Contract(
          process.env.NEXT_PUBLIC_USDT_ADDRESS!,
          MockUSDTABI,
          signer
        );
        const balance = await usdt.balanceOf(account);
        setUsdtBalance(ethers.formatUnits(balance, 6));
      }
    };
    fetchBalance();
  }, [provider, account]);

  const handleDeposit = async () => {
    if (!provider || !account) {
      setStatus('Please connect wallet first.');
      return;
    }

    try {
      const signer = await provider.getSigner();
      const usdt = new ethers.Contract(
        process.env.NEXT_PUBLIC_USDT_ADDRESS!,
        MockUSDTABI,
        signer
      );
      const vault = new ethers.Contract(
        process.env.NEXT_PUBLIC_VAULT_ADDRESS!,
        VaultABI,
        signer
      );

      const parsedAmount = ethers.parseUnits(amount, 6);

      setStatus('⏳ Approving...');
      const approveTx = await usdt.approve(
        process.env.NEXT_PUBLIC_VAULT_ADDRESS!,
        parsedAmount
      );
      await approveTx.wait();

      setStatus('⏳ Depositing...');
      const depositTx = await vault.deposit(parsedAmount);
      await depositTx.wait();

      setStatus('✅ Deposit successful!');
      const formattedDeposit = ethers.formatUnits(parsedAmount, 6);
      setUserDeposit(formattedDeposit);
      localStorage.setItem('userDeposit', formattedDeposit);

      setAmount('');
      const newBalance = await usdt.balanceOf(account);
      setUsdtBalance(ethers.formatUnits(newBalance, 6));
    } catch (error) {
      console.error('❌ Deposit Error:', error);
      setStatus('❌ Deposit failed.');
    }
  };



  return (
    <div className="w-full flex flex-col lg:gap-6 gap-4">
      <div className="w-full flex items-center lg:gap-10 md-gap-8 gap-5">
        <BiArrowBack
          onClick={() => router.push(`/lend`)}
          className="size-5 text-sm hover:text-[var(--primary)] cursor-pointer"
        />
        <div className="flex items-center lg:gap-3 gap-2">
          <Image
            src={tokenData?.collateralAsset.icon!}
            alt="Token Icon"
            width={48}
            height={48}
            className="rounded-full"
          />
         <div>
                    <p className="lg:text-base text-sm text-[var(--grey)]">{tokenData?.collateralAsset.name}</p>
                    <h2 className="lg:text-2xl md:text-xl font-semibold">{tokenData?.collateralAsset.symbol}++</h2>
                </div>
            </div>
        </div>

    <div className={`grid lg:grid-cols-6 grid-cols-1 lg:gap-6 gap-4`}>
        <div className='flex flex-col lg:gap-6 gap-4 lg:col-span-4 lg:order-1 order-2 overflow-y-auto w-full min-w-0'>
            <div className={`flex flex-col gap-6 w-full bg-white/10 p-4 rounded-xl border border-gray-700`}>
                <h3 className="text-lg font-semibold">APY</h3>
                <div className='flex items-center justify-start'>
                    <p className="flex-1 flex flex-col gap-2">
                        <span className='text-[var(--grey)] text-sm'>Supply APY:</span>
                        <span className='lg:text-lg text-base font-semibold'>{tokenData?.supplyApy.base}% {tokenData?.supplyApy.boosted === 'yes' && <span className="ml-2 font-normal bg-[var(--greens)]/50 py-1 px-2 text-xs rounded-xl">Boosted</span>}</span>
                    </p>
                    <p className="flex-1 flex flex-col gap-2">
                        <span className='text-[var(--grey)] text-sm'>Fixed APY:</span>
                        <span className='lg:text-lg text-base font-semibold'>{tokenData?.fixedApy}%</span>
                    </p>
                </div>
            </div>

            <div className={`flex flex-col gap-6 w-full bg-white/10 p-4 rounded-xl border border-gray-700`}>
                <h3 className="text-lg font-semibold">Pool Statistics</h3>
                <div className='flex items-center md:justify-start justify-between'>
                    <p className="md:flex-1 flex flex-col gap-2">
                        <span className='text-[var(--grey)] text-sm'>Total Supply:</span>
                        <span className='lg:text-lg text-base font-semibold'>${tokenData?.totalSupply.amount}</span>
                    </p>
                    <p className="md:flex-1 flex flex-col gap-2">
                        <span className='text-[var(--grey)] text-sm'>Value:</span>
                        <span className='lg:text-lg text-base font-semibold'>${tokenData?.totalSupply.value}M</span>
                    </p>
                     <p className="md:flex-1 flex flex-col gap-2">
                        <span className='text-[var(--grey)] text-sm'>TVL:</span>
                        <span className='lg:text-lg text-base font-semibold'>{tokenData?.liquidationLTV}%</span>
                    </p>
                </div>
            </div>

             <div className={`flex flex-col gap-6 w-full bg-white/10 p-4 rounded-xl border border-gray-700`}>
                <h3 className="text-lg font-semibold">About</h3>
                <div className='flex flex-col items-start gap-4'>
                    <p className="text-sm">{tokenData?.moreInfo.description}</p>
                    <ul className="flex flex-col gap-2 text-sm text-[var(--grey)] list-disc list-inside">
                        <li>{tokenData?.moreInfo.whatYouGet.PT}</li>
                        <li>{tokenData?.moreInfo.whatYouGet.YT}</li>
                    </ul>
                </div>
            </div>

        </div>

      <div className={`flex flex-col gap-4 lg:col-span-2 lg:order-2 order-1 self-start bg-white/10 p-4 whitespace-nowrap rounded-xl border border-gray-700 transition-all duration-500 ease-in-out sticky top-0`}>
          <div className='w-full flex flex-col gap-4 p-4 rounded-xl relative bg-[var(--background)]'>
              <p className='text-white/80 text-sm'>Balance {tokenData?.collateralAsset.symbol}++</p>
              <p className='text-[var(--grey)]'>{usdtBalance}</p>
          </div>
          {account && (
                        <div className='w-full flex flex-col gap-4 p-4 border border-gray-700 rounded-xl bg-gray-200/10 md:text-sm text-xs'>
               <input
                type="text"
                placeholder="Enter value..."
                 value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="outline-none w-full border p-3 font-medium rounded-lg transition lg:text-sm text-xs text-[var(--grey)] focus:text-white focus:border-indigo-700 bg-white/10 whitespace-nowrap border-gray-700"
            />
            <Button
                  type="button"
                       onClick={handleDeposit}
                  className={`border-gray-700 rounded-xl bg-[var(--primary)]/80 hover:bg-[var(--primary)]/60`}
              >
              Deposit
              </Button>
              {status && <p className="text-sm">{status}</p>}
            </div>
          )}
          <div className='w-full flex flex-col gap-2 p-4 border border-gray-700 rounded-xl bg-gray-200/10 md:text-sm text-xs'>
              <p className='flex items-center justify-between text-[var(--grey)]'>
                <span>Supply APY</span>
                <span className='text-white'>{tokenData?.supplyApy.base}%</span>
              </p>
              <p className='flex items-center justify-between text-[var(--grey)]'>
                <span>Deposit Value</span>
                <span className='text-white'>{userDeposit ? userDeposit : '-'}</span>
              </p>
              <Button
                  type="button"
                  onClick={account ? disconnectWallet : connectWallet}
                  className={`border-gray-700 mt-5 rounded-xl ${
                  account
                      ? 'bg-[var(--primary)]/30 hover:bg-[var(--primary)]/40' 
                      : 'bg-white/10 whitespace-nowrap hover:bg-[var(--background)] border-gray-700'
                  }`}
              >
                  {account
                  ? `Disconnect`
                  : 'Connect Wallet'}
              </Button>
          </div>
      </div>
    </div>
      
    </div>
  );
}; 

export default LendClient;        









