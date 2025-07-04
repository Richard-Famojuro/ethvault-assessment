'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useMetaMask } from '@/hooks/useMetamask';
import { useRouter } from 'next/navigation';
import AdminHeader from '@/components/admin/AdminHeader';
import MobileScreen from '@/components/admin/MobileScreen';



export default function AdminLayout({ children }: { children: ReactNode }) {
  const { account, connectWallet } = useMetaMask();
  const router = useRouter();
  const [checkedAccess, setCheckedAccess] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

 useEffect(() => {
  if (typeof window !== 'undefined') {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 680);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }
}, []);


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
    <>
    {!isDesktop ? (
      <MobileScreen />
    ) : (
      <div className=' w-full flex flex-col min-h-screen backdrop-blur relative'>
         <div className="absolute inset-0 isolate -z-[2] hidden contain-strict lg:block">
            <div className="absolute right-0 top-[430px] h-64 w-48 -translate-y-[350px] -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,#4318D1_0,#ff4dfe_50%,#ffb547_80%)] opacity-5"></div>
            <div className="absolute left-[200px] top-1/2 h-64 w-48 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,#ff4dfe_0,#4318D1_80%,transparent_100%)] opacity-10"></div>  
        </div>
      <AdminHeader  />
      <main className="p-5 items-center">
        {!account ? (
          <p>Please connect your wallet to access admin features.</p>
        ) : !checkedAccess ? (
          <p>Verifying access...</p>
        ) : (
          children
        )}
      </main>
    </div>
    )}
    </>
  );
}


