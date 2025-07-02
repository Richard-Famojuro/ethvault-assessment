import React, { useState } from 'react'
import { FaSearch, FaTh } from 'react-icons/fa'
import { ImMenu } from "react-icons/im";
import { borrowData } from '@/data/dashboard/borrow'
import { useBorrowStore } from '@/store/borrowStore'
import Button from '../../Button'
import { BorrowTypes } from '@/types/dashboard/borrow';
import { useDashboardStore } from '@/store/dashboardStore';
import MoreInfoModal from './MoreInfoModal';
import BorrowCard from './BorrowCard';


const BorrowGrid = () => {
  const { searchTerm, view, setView, setSearchTerm } = useBorrowStore();
  const [activeItem, setActiveItem] = useState<BorrowTypes | null>(null);
  const { modalOpen } = useDashboardStore();


  const filteredData = borrowData.filter(item =>
    item.collateralAsset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.collateralAsset.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div id='market' className="w-full flex flex-col lg:gap-6 md:gap-5 gap-4">
      <div className='w-full flex items-center justify-between'>
        <h2 className="lg:text-xl text-lg font-semibold">DefiLords Market</h2>
         <div className='flex items-center gap-2'>
            <Button
                type='button'
                title="Toggle View"
                className='flex items-center bg-white/10 border-white/20 hover:bg-gray-900'
                onClick={() => {setView(view === 'table' ? 'grid' : 'table'); setSearchTerm('')}}
            >
                <span className='p-0.5 text-[var(--grey)]'>{view === 'table' ? <FaTh className='w-4 h-4' /> : <ImMenu className='w-4 h-4' />}</span>
            </Button>
            <div className="md:w-56 w-40 relative flex items-center">
            <span className="absolute left-4 flex items-center pr-3 z-5">
                <FaSearch className='w-4 h-4 text-[var(--grey)]' />
            </span>
            <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="outline-none w-full border lg:pr-4 pl-10 lg:py-3 pr-3 py-3 font-medium rounded-lg transition lg:text-sm text-xs text-[var(--grey)] focus:text-white focus:border-indigo-700 bg-white/10 whitespace-nowrap border-gray-700"
            />
            </div>
        </div>
      </div>

    {modalOpen && activeItem ? (
      <MoreInfoModal data={activeItem} />
        ) : (
        <BorrowCard data={filteredData} setActiveItem={setActiveItem} />
        )}

    </div>
  )
}

export default BorrowGrid