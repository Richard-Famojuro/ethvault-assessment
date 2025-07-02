'use client'

import React from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from '@tanstack/react-table'
import Image from 'next/image'
import { StrategyTypes } from '@/types/dashboard/strategy'
import { strategyData } from '@/data/dashboard/strategy'
import { MdBolt } from "react-icons/md";
import { FaSearch, FaTh } from "react-icons/fa";
import { ImMenu } from "react-icons/im";
import { GoArrowDown, GoArrowUp } from "react-icons/go";
import { BiSort } from "react-icons/bi";
import Button from '../../Button'
import { useStrategyStore } from '@/store/strategyStore'


export default function StrategyTable() {
    const { view, setView, setSearchTerm } = useStrategyStore()
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [globalFilter, setGlobalFilter] = React.useState('')


 
    const handleAction = (type: 'supply' | 'borrow', asset: string, amount: string) => {
    if (type === 'supply') {
        console.log(`SUPPLY → Asset: ${asset}, Total Supply: ${amount}`)
    } else {
        console.log(`BORROW → Asset: ${asset}, Total Borrow: ${amount}`)
    }

    }



  const columns = React.useMemo<ColumnDef<StrategyTypes>[]>(
    () => [
      {
        accessorFn: row => row.asset.symbol,
        id: 'asset',
        header: 'Asset',
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
              <Image src={row.original.asset.icon} alt={row.original.asset.symbol} width={32} height={32} className='object-contain shrink-0 self-center h-8 w-8 aspect-square'/>
            <span className='text-sm'>{row.original.asset.symbol}</span>
          </div>
        ),
      },
      {
        accessorFn: row => row.totalSupplyUSD,
        id: 'totalSupplyApy',
        header: 'Total Supply APY',
        cell: ({ row }) => (
          <div>
            <div className='text-sm'>{row.original.totalSupplyApy}</div>
            <div className="text-xs text-[var(--grey)]">{row.original.totalSupplyUSD}</div>
          </div>
        ),
      },
      {
        accessorFn: row => row.totalBorrowUSD,
        id: 'totalBorrowApy',
        header: 'Total Borrow APY',
        cell: ({ row }) => (
          <div>
            <div className='text-sm'>{row.original.totalBorrowApy}</div>
            <div className="text-xs text-[var(--grey)]">{row.original.totalBorrowUSD}</div>
          </div>
        ),
      }, 
    {
      accessorFn: row => row.liquidationLTV,
      id: 'ltv',
      header: 'Liquidation LTV',
      cell: info => <span className="text-sm">{info.getValue() as string}</span>,
    },
        {
        accessorFn: row => row.fixedSupplyAPY.base,
        id: 'fixedSupplyAPY',
        header: 'Fixed Supply APY',
        cell: ({ row }) => {
            const { base, boosted } = row.original.fixedSupplyAPY
            const asset = row.original.asset.symbol
            const amount = row.original.totalSupplyApy


          return (
            <div className="flex items-center gap-5">
                <div className='flex flex-col'>
                    <div className='text-sm'>{base}</div>
                       {boosted ? (
                        <div className="flex items-center gap-2 text-xs">
                            <span className='text-[var(--greens)] font-semibold'>{boosted}</span>
                            <MdBolt className="w-4 h-4 mr-1 text-[var(--solar)]" />
                        </div>
                     ) : (
                        <div className="flex items-center self-end gap-2 text-xs invisible">
                            <span className='text-[var(--greens)] font-semibold'>0.00%</span>
                            <MdBolt className="w-4 h-4 mr-1 text-[var(--solar)]" />
                        </div>
                     )}
                </div>
                <Button
                    type="button"
                    className='flex items-center bg-white/10 hover:bg-gray-900 border-gray-700 '
                    onClick={() => handleAction('supply', asset, amount)}
                >
                    <span className='text-center'>Supply</span>
                </Button>
            </div>
          )
        },
      },
      {
        accessorFn: row => row.fixedBorrowAPY.base,
        id: 'borrowAPY',
        header: 'Borrow APY',
        cell: ({ row }) => {
            const { base, boosted } = row.original.fixedBorrowAPY
            const asset = row.original.asset.symbol
            const amount = row.original.totalBorrowApy

          return (
            <div className="flex items-center gap-5">
               <div className='flex flex-col'>
                    <div className='text-sm'>{base}</div>
                       {boosted ? (
                        <div className="flex items-center gap-2 text-xs">
                            <span className='text-[var(--greens)] font-semibold'>{boosted}</span>
                            <MdBolt className="w-4 h-4 mr-1 text-[var(--solar)]" />
                        </div>
                     ) : (
                        <div className="flex items-center self-end gap-2 text-xs invisible">
                            <span className='text-[var(--greens)] font-semibold'>0.00%</span>
                            <MdBolt className="w-4 h-4 mr-1 text-[var(--solar)]" />
                        </div>
                     )}
                </div>
               <Button
                        type='button'
                        className='flex items-center bg-[var(--primary)]/80 hover:bg-[var(--primary)]/60 border-white/20'
                        onClick={() => handleAction('borrow', asset, amount)}
                    >
                        <span className='text-center'>Borrow</span>
                </Button>
            </div>
          )
        },
      },
    ],
    []
  )

  const table = useReactTable({
    data: strategyData,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <div id='market' className="w-full flex flex-col lg:gap-6 md:gap-5 gap-4 scrollbar-hide">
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
                    <FaSearch className='w-4 text-[var(--grey)]' />
                </span>
                <input
                        type="text"
                        placeholder="Search..."
                        value={globalFilter}
                        onChange={e => setGlobalFilter(e.target.value)}
                        className=" outline-none w-full border lg:pr-4 pl-10 lg:py-3 pr-3 py-3 font-medium rounded-lg transition lg:text-sm text-xs text-[var(--grey)] focus:text-white focus:border-indigo-700 bg-white/10 whitespace-nowrap border-gray-700"
                    />
            </div>
        </div>
         
     </div>

      <div data-aos="fade-up" data-aos-delay= "300" className="overflow-auto whitespace-nowrap scrollbar-hide">
            <div  className="align-middle inline-block min-w-full">
                <div className="overflow-hidden rounded-xl bg-white/10 border border-gray-700">
                <table className="min-w-full divide-y divide-[var(--background)]">
                    <thead className='bg-[var(--primary)]/30'>
                        {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map(header => (
                            <th
                                key={header.id}
                                onClick={header.column.getToggleSortingHandler()}
                                className="text-left text-sm font-light p-4 text-[var(--foreground)]/80 tracking-wider capitalize cursor-pointer">
                                <div className="flex items-center gap-1">
                                {flexRender(header.column.columnDef.header, header.getContext())}
                                {{
                                    asc: <GoArrowUp className='w-4 h-4' />,
                                    desc: <GoArrowDown className='w-4 h-4' />,
                                }[header.column.getIsSorted() as string] ?? <BiSort className='w-4 h-4' />}
                                </div>
                            </th>
                            ))}
                        </tr>
                        ))}
                    </thead>
                   <tbody className='divide-y divide-[var(--background)]'>
                    {table.getRowModel().rows.length > 0 ? (
                      table.getRowModel().rows.map(row => (
                        <tr key={row.id} className='hover:bg-[var(--primary)]/15 cursor-pointer'>
                          {row.getVisibleCells().map(cell => (
                            <td key={cell.id} className="p-4 lg:text-base text-sm text-left whitespace-nowrap">
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={table.getAllColumns().length} className="text-center text-sm py-6 text-[var(--grey)]">
                          No results found.
                        </td>
                      </tr>
                    )}
</tbody>

                </table>
            </div>
        </div>
      </div>

      <div className="justify-between items-center mt-4 text-sm hidden">
        <div>
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </div>
        <div className="flex items-center gap-5">
           <Button
                type="button"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className='flex items-center bg-white/10 hover:bg-gray-900 border-gray-700 disabled:opacity-50'
            >
                <span className='text-center'>Prev</span>
            </Button>
           <Button
                type="button"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className='flex items-center bg-white/10 hover:bg-gray-900 border-gray-700 disabled:opacity-50'
            >
                <span className='text-center'>Next</span>
            </Button>
        </div>
      </div>
    </div>
  )
}
