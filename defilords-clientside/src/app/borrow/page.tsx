'use client';

import HowItWorks from "@/components/dashboard/borrow/HowItWorking";
import Borrow from "@/components/dashboard/borrow/Borrow";
import { useMenuStore } from "@/store/menuStore";

const page = () => {
  const { collapsed, toggleCollapse } = useMenuStore();
  
  return (
      <>
        <HowItWorks collapsed={collapsed} toggleCollapse={toggleCollapse}/>
        <Borrow collapsed={collapsed}/>
      </>
  );
}

export default page