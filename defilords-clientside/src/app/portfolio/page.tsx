"use client" 

import { useState } from 'react';
import Image from 'next/image';
import PortfolioOverview from '@/components/dashboard/portfolio/PortfolioOverview';
import NetworkBalances from '@/components/dashboard/portfolio/NetworkBalance';
import Tabs from '@/components/dashboard/portfolio/Tabs';
import PoolCard from '@/components/dashboard/portfolio/PoolCard';
import YieldChart from '@/components/dashboard/portfolio/YieldChart';
import MaturityProgress from '@/components/dashboard/portfolio/MaturityProgress';
import TransactionHistory from '@/components/dashboard/portfolio/TransactionHistory';
import { userPositions } from '@/data/dashboard/portfolio';
import avatar from '@/assets/dashboard/portfolio/fox.png'
import { useMetaMask } from '@/hooks/useMetamask';
import { FiCopy } from 'react-icons/fi';
import { FaCheck } from "react-icons/fa";
import { dummyNetworkData, dummyTxData } from '@/data/dashboard/portfolio';
import portfolio from '@/assets/dashboard/portfolio/portfolio.png'
import Button from '@/components/Button';

const PortfolioPage = () => {
  const [activeTab, setActiveTab] = useState('Positions Overview');
  const { account, connectWallet } = useMetaMask();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(account!);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); 
  };


  return (
     <div className="w-full flex flex-col lg:gap-6 gap-4">
     {account ? (
      <>
        <div className='flex items-center justify-between mb-6'>
       <div className='flex flex-col items-start gap-2'>
          <h1 className="lg:text-2xl md:text-xl font-semibold">Portfolio</h1>
          <p className="lg:text-base text-sm text-[var(--grey)]">Track all your Defilord positions in one place.</p>
       </div>
       <div className="flex items-center lg:gap-3 gap-2">
          <Image
            src={avatar}
            alt="Token Icon"
            width={48}
            height={48}
            className="rounded-full size-12"
          />
        <div className='md:flex hidden items-center gap-3 relative'>
          <p className="lg:text-base text-sm text-[var(--grey)]">{account?.slice(0, 6)}...{account?.slice(-4)}</p>  
          {copied ? (
              <FaCheck size={16} className='text-[var(--greens)]' />
          ): (
            <button onClick={handleCopy} className="text-[var(--grey)] hover:text-white">
            <FiCopy size={16} className='cursor-pointer' />
          </button>
          )}
        </div>
      </div>
     </div>


      <PortfolioOverview />
      <NetworkBalances balances={dummyNetworkData} />

      <Tabs
        tabs={['Positions Overview', 'Transaction History']}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === 'Positions Overview' ? (
        <>
          <PoolCard positions={userPositions} />
          <YieldChart />
          <MaturityProgress startDate="2025-01-01" endDate="2026-01-01" />
        </>
      ) : (
        <TransactionHistory data={dummyTxData} />
      )}
      </>
     ) : (
      <div className='flex flex-col items-center lg:gap-0 gap-8'>
        <Image 
          src={portfolio}
          alt='portfolio'
          className='w-[500px] h-80 opacity-85'
        />
        <div className='flex flex-col items-center gap-5'>
          <p className="lg:text-base text-sm">Please connect your wallet to continue</p>
         <Button
                    type="button"
                    onClick={connectWallet}
                    className={`border-transparent ${
                    account
                        ? 'bg-white/10 hover:bg-gray-900'
                        : 'bg-[var(--primary)] hover:bg-[var(--primary)]/80'
                    }`}
                >
                  Connect Wallet
                </Button>
        </div>
      </div>
     )}
    </div>
  );
};

export default PortfolioPage;
