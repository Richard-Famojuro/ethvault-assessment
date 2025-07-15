import { dummyData } from "@/data/dashboard/portfolio";

const PortfolioOverview = () => {

  return (
    <div className="w-full grid lg:grid-cols-3 grid-cols-2 gap-4">
        <SummaryCard title="Total Portfolio Value" value={`$${dummyData.totalValue}`} />
        <SummaryCard title="Claimable Yield" value={`$${dummyData.claimableYield}`} 
        children={<button className="bg-[var(--primary)]/80 hover:bg-[var(--primary)]/70 border border-gray-700 px-4 py-2 rounded-lg text-white text-sm font-medium cursor-pointer">Claim</button>} />
      <SummaryCard title="Active Positions" value={dummyData.activePools.toString()} />
    </div>
  );
};

const SummaryCard = ({ title, value, children }: { title: string; value: string, children?:React.ReactNode }) => (
  <article className="flex justify-between items-center p-4 w-full rounded-xl col-span-1 bg-white/10 border border-gray-700">
        <div className="flex flex-col grow items-start md:gap-2 gap-1">
          <h3 className="text-[var(--grey)] text-sm">{title}</h3>
          <p className="md:text-xl text-lg font-semibold text-white">{value}</p>
        </div>
        <p className="text-[var(--greens)] text-sm md:block hidden">{children}</p>
    </article>
);

export default PortfolioOverview;



