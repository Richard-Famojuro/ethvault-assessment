'use client';

import HowItWorks from "@/components/dashboard/lending/HowItWorking";
import Lend from "@/components/dashboard/lending/Lend";
import { useMenuStore } from "@/store/menuStore";
import StatCard from "@/components/dashboard/StatCard";
import { statCards } from "@/data/dashboard/statCard";
import EarningsSimulator from "@/components/dashboard/lending/EarningSimulator";

const page = () => {
  const { collapsed, toggleCollapse } = useMenuStore();
  
  return (
      <>
       <EarningsSimulator />
        <div className="w-full grid lg:grid-cols-4 grid-cols-2 gap-4">
          {statCards.map((card) => (
            <StatCard
              key={card.title}
              title={card.title}
              value={card.value}
              change={card.change}
            />
          ))}
      </div>
        <HowItWorks collapsed={collapsed} toggleCollapse={toggleCollapse}/>
        <Lend collapsed={collapsed}/>
      </>
  );
}

export default page