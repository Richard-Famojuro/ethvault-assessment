import { StaticImageData } from "next/image";
import  Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaInfoCircle } from "react-icons/fa";

const NetworkBalances = ({ balances }: { balances: { name: string; symbol: string, amount: string, boosted: number, logo: StaticImageData, comingSoon:string, color: string }[] }) => {
   const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
    const router = useRouter();
  
    
  const handleCardClick = (token: string) => {
    console.log(token)
      router.push(`/lend/${token.toLowerCase()}`);
    };
  return (
  
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
    {balances.map((network, index) => {
         const isHovered = hoveredCardIndex === index;
      return  (
      <div         
        key={index}
        onMouseEnter={() => setHoveredCardIndex(index)}
        onMouseLeave={() => setHoveredCardIndex(null)}
        style={{ borderColor: `${isHovered ? `${network.color}` : `${network.color}B3`}` }}  
        onClick={() => {
          if (network.comingSoon !== 'Yes') {
            handleCardClick(network.symbol);
          }
        }}
        className={`flex items-center gap-5 bg-white/10 p-4 rounded-xl  border shadow-lg transition-colors duration-300 overflow-hidden backdrop-blur relative
                  ${network.comingSoon === 'Yes' && isHovered ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
         {/* Gradient Overlay */}
          <div           
          style={{
              background: `${isHovered && network.comingSoon !== 'Yes' ? `linear-gradient(to right, ${network.color}40, transparent)` : `linear-gradient(to right, ${network.color}26, transparent)`}`,
            }}
          className={`absolute inset-0 z-0 pointer-events-none`} />
           {/* Coming Soon Overlay */}
            <div
            className={`absolute inset-0 flex flex-col justify-center items-center bg-gradient-to-t from-black/40 to-transparent transition-all ease-in-out duration-300 ${
              network.comingSoon === 'Yes' && isHovered ? '' : 'invisible'
            }`}
          >
            <div className="flex items-center justify-center gap-2 bg-gray-700 bg-opacity-40 rounded-xl text-[var(--solar)] py-1 px-3 z-10">
              <FaInfoCircle className="h-4 w-4" />
              <p className="font-extrabold lg:text-sm text-xs opacity-90">Coming Soon</p>
            </div>
          </div>

         <Image
            src={network.logo}
            alt={network.name}
            className="w-10 h-10"
        />
       
        <div>
            <p className="text-sm text-[var(--grey)]">{network.name}</p>
            <h2 className="">${network.amount} <span className="text-sm text-[var(--grey)]">({network.boosted}%)</span></h2>
        </div>
      </div>
    )
    })}
  </div>
)};

export default NetworkBalances;

