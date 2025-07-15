import React, { useState } from 'react';
import { BsInfoCircle, BsInfoCircleFill } from 'react-icons/bs';
import { MdBolt } from 'react-icons/md';
import Image from 'next/image';
import Button from '@/components/Button';
import { formatDateWithCountdown } from '@/utils/formatDate';
import eth from '@/assets/dashboard/lend/eth2.png'
import { useDashboardStore } from '@/store/dashboardStore';
import { LendTypes } from '@/types/dashboard/lend';
import { FaInfoCircle } from 'react-icons/fa';
import { useRouter } from 'next/navigation';


type LendCardProps = {
  data: LendTypes[]
  setActiveItem: (item: any) => void;
};


const LendCard: React.FC<LendCardProps> = ({ data, setActiveItem }) => {
const router = useRouter();
  const { toggleModal } = useDashboardStore();
  const [hoveredInfo, setHoveredInfo] = useState<number | null>(null);
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  
const handleCardClick = (token: string) => {
    router.push(`/lend/${token.toLowerCase()}`);
  };


  return (
    <div
      data-aos="fade-up"
      data-aos-delay="300"
      className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 scrollbar-hide"
    >
      {data.length > 0 ? (
        data.map((item, index) => {
          const isHovered = hoveredCardIndex === index;

          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredCardIndex(index)}
              onMouseLeave={() => setHoveredCardIndex(null)}
              className={`relative group border border-gray-700 hover:border-[var(--primary)] rounded-xl shadow-lg transition-colors duration-300 overflow-hidden backdrop-blur-md bg-white/10 hover:bg-white/5 ${
                item.comingSoon === 'Yes' && isHovered ? 'cursor-not-allowed' : ''
              }`}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/10 to-transparent z-0 pointer-events-none" />

              {/* Coming Soon Overlay */}
              <div
                className={`absolute inset-0 flex flex-col justify-center items-center bg-gradient-to-t from-black/40 to-transparent transition-all ease-in-out duration-300 ${
                  item.comingSoon === 'Yes' && isHovered ? '' : 'invisible'
                }`}
              >
                <div className="flex items-center justify-center gap-2 bg-gray-700 bg-opacity-40 rounded-xl text-[var(--solar)] py-1 px-3 z-10">
                  <FaInfoCircle className="h-4 w-4" />
                  <p className="font-extrabold lg:text-sm text-xs opacity-90">Coming Soon</p>
                </div>
              </div>

              {/* Content */}
              <div
                className={`relative z-10 flex flex-col gap-6 p-4 ${
                  item.comingSoon === 'Yes' && isHovered ? 'pointer-events-none' : ''
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.collateralAsset.icon.src}
                      alt={item.collateralAsset.name}
                      className="w-10 h-10"
                    />
                    <div>
                      <h3 className="text-lg font-bold">
                        {item.collateralAsset.name}{' '}
                        <span className="text-base">({item.collateralAsset.symbol})</span>
                      </h3>
                      <div className="w-full flex items-center gap-3 lg:text-sm text-xs text-[var(--grey)]">
                        <span>{formatDateWithCountdown(item.date)}</span>
                        <span
                          className="inline w-[13px] h-[13px]"
                          onMouseEnter={() => setHoveredInfo(index)}
                          onMouseLeave={() => setHoveredInfo(null)}
                        >
                          {hoveredInfo === index ? (
                            <BsInfoCircleFill
                              onClick={() => {
                                setActiveItem(item);
                                toggleModal();
                              }}
                              className="w-full h-full cursor-pointer hidden group-hover:block"
                            />
                          ) : (
                            <BsInfoCircle className="w-full h-full cursor-pointer hidden group-hover:block" />
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Image
                    src={eth}
                    alt="Ethereum"
                    width={24}
                    height={24}
                    className="object-contain shrink-0 self-start lg:w-7 lg:h-7 w-5 h-5 aspect-square"
                  />
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 text-sm text-white">
                  <div>
                    <p className="text-xs text-[var(--grey)] uppercase tracking-wide" title='All tokens that currently exist, including locked ones.'>Total Supply</p>
                    <p className="font-semibold lg:text-lg text-base">
                      ${Number(item.totalSupply.amount).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--grey)] uppercase tracking-wide" title='Live market rate borrowers pay'>Supply APY</p>
                    <p className="font-semibold text-base flex items-center gap-2">
                      <span>{item.supplyApy.base}%</span>
                      <MdBolt
                        className={`w-4 h-4 text-[var(--solar)] ${
                          item.supplyApy.boosted === 'yes' ? '' : 'invisible'
                        }`}
                      />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--grey)] uppercase tracking-wide" title='What you earn'>Fixed APY</p>
                    <p className="font-semibold text-base">{item.fixedApy}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--grey)] uppercase tracking-wide" title='Collateral used vs loan taken'>LTV</p>
                    <p className="text-base font-semibold">{item.liquidationLTV}%</p>
                  </div>
                </div>

                <Button
                  type="button"
                  className="flex items-center bg-[var(--primary)]/30 hover:bg-[var(--primary)]/40 border border-transparent hover:border-[var(--primary)] rounded-xl shadow-lg"
                  onClick={() => handleCardClick(item.collateralAsset.symbol)}
                >
                  <span className="text-center">Deposit</span>
                </Button>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-center text-sm text-[var(--grey)] col-span-full">No results found.</p>
      )}
    </div>
  );
};

export default LendCard;
