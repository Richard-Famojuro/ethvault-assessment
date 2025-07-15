'use client';

import VaultHighlights from "@/components/dashboard/strategy/VaultHighlights";
import Strategy from "@/components/dashboard/strategy/Strategy";
import { useMenuStore } from "@/store/menuStore";

const page = () => {
  const { collapsed, toggleCollapse } = useMenuStore();
  
  return (
      <>
         <VaultHighlights collapsed={collapsed} toggleCollapse={toggleCollapse}/>
         <Strategy collapsed={collapsed}/>
      </>
  );
}

export default page