import React from 'react'
import { FaSearch, FaTh } from 'react-icons/fa'
import { ImMenu } from "react-icons/im";
import { strategyData } from '@/data/dashboard/strategy'
import { useStrategyStore } from '@/store/strategyStore'
import Button from '../../Button'

const StrategyGrid = () => {
  const { searchTerm, view, setView, setSearchTerm } = useStrategyStore()

  const filteredData = strategyData.filter(item =>
    item.asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.asset.symbol.toLowerCase().includes(searchTerm.toLowerCase())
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

      <div data-aos="fade-up" data-aos-delay= "300" className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 scrollbar-hide">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <div
  key={index}
  className="relative border border-gray-700 hover:border-[var(--primary)] rounded-xl shadow-lg transition-colors duration-300 overflow-hidden cursor-pointer backdrop-blur-md bg-white/10 hover:bg-white/5"
>
  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/10 to-transparent z-0 pointer-events-none" />

  {/* Content */}
  <div className="relative z-10 flex flex-col gap-13 p-4">
    {/* Header */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src={item.asset.icon.src} alt={item.asset.name} className="w-10 h-10" />
        <div>
          <h3 className="text-lg font-bold text-white">{item.asset.name}</h3>
          <p className="text-sm text-[var(--grey)]">{item.asset.symbol}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-xs text-[var(--grey)] uppercase tracking-wide">LTV</p>
        <p className="text-based font-semibold">{item.liquidationLTV}</p>
      </div>
    </div>

    {/* Metrics */}
    <div className="grid grid-cols-2 gap-4 text-sm text-white">
      <div>
        <p className="text-xs text-[var(--grey)] uppercase tracking-wide">Total Supply</p>
        <p className="font-semibold lg:text-lg text-base">{item.totalSupplyApy}</p>
        <p className="text-sm text-[var(--grey)]">{item.totalSupplyUSD}</p>
      </div>
      <div>
        <p className="text-xs text-[var(--grey)] uppercase tracking-wide">Total Borrow</p>
        <p className="font-semibold lg:text-lg text-base">{item.totalBorrowApy}</p>
        <p className="text-sm text-[var(--grey)]">{item.totalBorrowUSD}</p>
      </div>
      <div>
        <p className="text-xs text-[var(--grey)] uppercase tracking-wide">Supply APY</p>
        <p className="font-semibold text-base">
          {item.fixedSupplyAPY.base}
          {item.fixedSupplyAPY.boosted && (
            <span className="text-[var(--greens)] text-sm"> + {item.fixedSupplyAPY.boosted}</span>
          )}
        </p>
      </div>
      <div>
        <p className="text-xs text-[var(--grey)] uppercase tracking-wide">Borrow APY</p>
        <p className="font-semibold text-base">{item.fixedBorrowAPY.base}</p>
      </div>
    </div>
  </div>
</div>


          ))
        ) : (
          <p className="text-center text-sm text-[var(--grey)] col-span-full">No results found.</p>
        )}
      </div>
    </div>
  )
}

export default StrategyGrid
