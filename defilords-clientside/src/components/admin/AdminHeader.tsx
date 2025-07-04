'use client';

import { useMetaMask } from '@/hooks/useMetamask';
import Logo from '../Logo';
import Button from '../Button';


const AdminHeader = () => {
    const { account, connectWallet } = useMetaMask();
      

  return (
    <header className="w-full lg:p-5 p-4 z-10 relative">
      <nav className="w-full flex flex-wrap justify-between items-center relative">
        <div className='flex items-center gap-2'>
             <Logo />
            <span className="xl:text-2xl md:text-xl text-lg font-semibold">
                Admin Dashboard
            </span>
        </div>
        

        <div
          className={`flex-col z-20 flex-wrap gap-6 p-6 rounded-2xl border border-gray-100 bg-white shadow-2xl shadow-gray-600/10 justify-end w-full opacity-0 translate-y-1 absolute top-full left-0 transition-all duration-300 scale-95 origin-top 
            lg:relative lg:scale-100 lg:flex lg:flex-row lg:items-center lg:gap-0 lg:p-0 lg:bg-transparent lg:w-7/12 lg:visible lg:opacity-100 lg:border-none`}
        >

          <div className="lg:w-auto w-full flex items-center lg:gap-4 gap-3 lg:mt-0 mt-16">

             <div className="relative group">
                <Button
                    type="button"
                    onClick={connectWallet}
                    className={`border-gray-700 ${
                    account
                        ? 'bg-white/10 hover:bg-gray-900'
                        : 'bg-[var(--primary)]/80 hover:bg-[var(--primary)]/70'
                    }`}
                >
                    {account
                    ? `${account.slice(0, 6)}... • ${account.slice(-4)} ETH`
                    : 'Connect Wallet'}
                </Button>
                </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default AdminHeader