import { StatCardProps } from "@/types/dashboard/statCard";
import React from "react";


const StatCard: React.FC<StatCardProps> = ({ title, value, change }) => {
  return (
      <article className="flex justify-between items-center p-4 w-full rounded-xl col-span-1 bg-white/10 border border-gray-700">
        <div className="flex flex-col grow items-start md:gap-2 gap-1">
          <h3 className="text-[var(--grey)] text-sm">{title}</h3>
          <p className="md:text-xl text-lg font-semibold text-white">{value}</p>
        </div>
        <p className="text-[var(--greens)] text-sm md:block hidden">{change}</p>
      </article>
  );
};

export default StatCard;
