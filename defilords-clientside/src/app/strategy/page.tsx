'use client';

import HowItWorks from "@/components/dashboard/strategy/HowItWorking";
import Strategy from "@/components/dashboard/strategy/Strategy";
import { useMenuStore } from "@/store/menuStore";

const page = () => {
  const { collapsed, toggleCollapse } = useMenuStore();
  
  return (
      <>
         <HowItWorks collapsed={collapsed} toggleCollapse={toggleCollapse}/>
         <Strategy collapsed={collapsed}/>
      </>
  );
}

export default page