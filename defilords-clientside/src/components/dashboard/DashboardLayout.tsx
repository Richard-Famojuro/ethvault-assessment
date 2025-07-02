'use client'

import { useEffect } from 'react';
import Header from '@/components/dashboard/Header'
import { MainWrapper } from './MainWrapper'
import Footer from './Footer'
import AOS from 'aos';
import { Toaster } from "react-hot-toast";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
       AOS.init({
       });
     }, []);

  return (
     <div className={`antialiased`}>
        <Toaster position="top-center" reverseOrder={false} />
        <div className=' w-full flex flex-col min-h-screen backdrop-blur relative'>
         <div className="absolute inset-0 isolate -z-[2] hidden contain-strict lg:block">
            <div className="absolute right-0 top-[430px] h-64 w-48 -translate-y-[350px] -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,#4318D1_0,#ff4dfe_50%,#ffb547_80%)] opacity-5"></div>
            <div className="absolute left-[200px] top-1/2 h-64 w-48 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,#ff4dfe_0,#4318D1_80%,transparent_100%)] opacity-10"></div>  
        </div>
        <Header />
        <MainWrapper children={children} />
        <Footer />
        </div>
      </div>
  )
}

export default DashboardLayout
