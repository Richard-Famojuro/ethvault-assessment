'use client'

import React from 'react'
import { LendTypes } from '@/types/dashboard/lend'
import Image from 'next/image'
import { MdOutlineClose } from 'react-icons/md'
import { useDashboardStore } from '@/store/dashboardStore'
import Button from '@/components/Button'
import { useRouter } from 'next/navigation';

type MoreInfoModalProps = {
  data: LendTypes | null
}

const MoreInfoModal: React.FC<MoreInfoModalProps> = ({ data }) => {
  const router = useRouter();
   const { modalOpen, toggleModal } = useDashboardStore();

    if (!modalOpen || !data) return null;


    const { moreInfo, collateralAsset } = data


    const handleCardClick = (token: string) => {
    router.push(`/lend/${token.toLowerCase()}`);
  };
 


  return (
      <div  data-aos="fade-left" data-aos-duration="600" className={`w-full border border-[var(--primary)] rounded-xl shadow-lg transition-colors duration-300 overflow-hidden backdrop-blur-md bg-white/5`} onClick={(e) => e.stopPropagation()}>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/10 to-transparent z-0 pointer-events-none" />
         <div className="relative z-10 flex flex-col gap-6 p-4">
            <div className='flex items-start justify-between mb-4'>
              <div className='flex items-center lg:gap-3 gap-2'>
              <Image
                src={collateralAsset.icon} 
                alt="Ethereum"
                width={48}
                height={48}
                className='object-contain shrink-0 self-start lg:w-12 lg:h-12 w-9 h-9 aspect-square'
                />
              <div>
                <h2 className="lg:text-lg font-semibold">{moreInfo.title}</h2>
                <p className="lg:text-sm text-xs text-[var(--grey)]">{moreInfo.subtitle}</p>
              </div>
            </div>
            <MdOutlineClose onClick={toggleModal} className={`h-5 w-5 hover:text-[var(--primary)] cursor-pointer transition duration-300`} />
          </div>

        <div className="grid md:grid-cols-3 grid-cols-2 gap-4 text-sm">
          <div>
            <p className="lg:text-base text-sm text-[var(--grey)]">Underlying Asset TVL</p>
            <p className="lg:text-sm text-xs font-semibold">{moreInfo.underlyingTVL}</p>
          </div>
          <div>
            <p className="lg:text-base text-sm text-[var(--grey)]">Network</p>
            <p className="lg:text-sm text-xs font-semibold">{moreInfo.network}</p>
          </div>
          <Button
              type="button"
              className="md:flex items-center bg-[var(--primary)]/30 hover:bg-[var(--primary)]/40 border border-transparent hover:border-[var(--primary)] rounded-xl shadow-lg lg:w-3/5 w-full hidden"
              onClick={() => handleCardClick(collateralAsset.symbol)}
            >
              <span className="text-center">Deposit</span>
            </Button>
        </div>

        <div className="w-full flex flex-col gap-2">
          <p className="lg:text-base text-sm text-[var(--grey)]">Market Description</p>
          <p className="lg:text-sm text-xs">{moreInfo.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className='flex flex-col gap-2'>
            <p className="lg:text-base text-sm text-[var(--grey)]">What do you get?</p>
            <p className="lg:text-sm text-xs">{moreInfo.whatYouGet.PT}</p>
            <p className="lg:text-sm text-xs">{moreInfo.whatYouGet.YT}</p>
          </div>
          <div className='flex flex-col gap-2'>
            <p className="lg:text-base text-sm text-[var(--grey)]">Deposit & Withdrawal</p>
            <p className="lg:text-sm text-xs">Deposit: {moreInfo.depositWithdraw.deposit}</p>
            <p className="lg:text-sm text-xs">Withdraw: {moreInfo.depositWithdraw.withdraw}</p>
          </div>
        </div>
        <Button
              type="button"
              className="md:hidden flex items-center bg-[var(--primary)]/30 hover:bg-[var(--primary)]/40 border border-transparent hover:border-[var(--primary)] rounded-xl shadow-lg w-full mt-3"
              onClick={() => handleCardClick(collateralAsset.symbol)}
            >
              <span className="text-center">Deposit</span>
            </Button>

        <div className="text-xs text-[var(--grey)] border-t border-white/10 pt-3">
          <p>Initiated by: {moreInfo.audit.initiatedBy}</p>
          <p>Audited by: {moreInfo.audit.integrationAuditedBy}</p>
        </div>
         </div>
    </div>
  )
}

export default MoreInfoModal
