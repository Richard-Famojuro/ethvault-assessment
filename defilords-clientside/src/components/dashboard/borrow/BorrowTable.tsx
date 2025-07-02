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
import { BorrowTypes } from '@/types/dashboard/borrow'
import { borrowData } from '@/data/dashboard/borrow'
import { MdBolt } from "react-icons/md";
import { FaInfoCircle, FaSearch, FaTh } from "react-icons/fa";
import { ImMenu } from "react-icons/im";
import { GoArrowDown, GoArrowUp } from "react-icons/go";
import { BiSort } from "react-icons/bi";
import Button from '../../Button'
import { useBorrowStore } from '@/store/borrowStore'
import { useRouter } from 'next/navigation';


export default function BorrowTable() {
    const { view, setView, setSearchTerm } = useBorrowStore()
    const router = useRouter();
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [globalFilter, setGlobalFilter] = React.useState<string>('')
    const [hoveredRow, setHoveredRow] = React.useState<string | null>(null);


  const handleCardClick = (token: string) => {
    router.push(`/borrow/${token.toLowerCase()}`);
  };


  const columns = React.useMemo<ColumnDef<BorrowTypes>[]>(
    () => [
      {
        accessorFn: row => row.collateralAsset.symbol,
        id: 'collateralAsset',
        header: 'Collateral asset',
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Image src={row.original.collateralAsset.icon} alt={row.original.collateralAsset.symbol} width={32} height={32} className='object-contain shrink-0 self-center h-8 w-8 aspect-square'/>
            <div className='flex flex-col'>
              <span className='text-xs text-[var(--grey)]'>{row.original.collateralAsset.name}</span>
              <span className='text-sm'>{row.original.collateralAsset.symbol}</span>
            </div>
          </div>
        ),
      },
      {
        accessorFn: row => row.debtAsset.symbol,
        id: 'debtAsset',
        header: 'Debt asset',
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Image src={row.original.debtAsset.icon} alt={row.original.debtAsset.symbol} width={32} height={32} className='object-contain shrink-0 self-center h-8 w-8 aspect-square'/>
            <div className='flex flex-col'>
              <span className='text-xs text-[var(--grey)]'>{row.original.debtAsset.name}</span>
              <span className='text-sm'>{row.original.debtAsset.symbol}</span>
            </div>
          </div>
        ),
      },
      {
        accessorFn: row => row.supplyApy,
        id: 'supplyApy',
        header: 'Supply APY',
        cell: ({ row }) =>  {
            const { base, boosted } = row.original.supplyApy

          return (
                <div className='flex items-center gap-2'>
                     {boosted === 'yes' ? (
                            <MdBolt className="w-4 h-4 mr-1 text-[var(--solar)]" />
                     ) : (
                            <MdBolt className="w-4 h-4 mr-1 text-[var(--solar)] invisible" />
                     )}
                    <span className='text-sm'>{base}%</span>
                </div>
              )
        },
      },
      {
        accessorFn: row => row.borrowApy,
        id: 'borrowApy',
        header: 'Borrow APY',
        cell: ({ row }) => (
          <div>
            <div className='text-sm'>{row.original.borrowApy}%</div>
          </div>
        ),
      }, 
    {
      accessorFn: row => row.liquidationLTV,
      id: 'ltv',
      header: 'Liquidity LTV',
      cell: info => <span className="text-sm">{info.getValue() as string}%</span>,
    },
     {
        accessorFn: row => row.totalSupply,
        id: 'liquidity',
        header: 'Liquidity',
        cell: ({ row }) => (
          <div>
            <div className='text-sm'>${Number(row.original.totalSupply.amount).toLocaleString()}</div>
          </div>
        ),
      }, 
    ],
    []
  )

  const table = useReactTable({
    data: borrowData,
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
                        table.getRowModel().rows.map(row => {
                          const isHovered = hoveredRow === row.id;
                          const isComingSoon = row.original.comingSoon === 'Yes';

                          return (
                            <tr
                              key={row.id}
                              onMouseEnter={() => setHoveredRow(row.id)}
                              onMouseLeave={() => setHoveredRow(null)}
                                onClick={() => handleCardClick(row.original.collateralAsset.symbol)}
                              className={`relative transition-all duration-300 ${
                                isHovered && isComingSoon ? 'bg-black/30 opacity-60 cursor-not-allowed' : 'hover:bg-[var(--primary)]/15 cursor-pointer'
                              }`}
                            >
                              {row.getVisibleCells().map(cell => (
                                <td key={cell.id} className="p-4 lg:text-base text-sm text-left whitespace-nowrap relative">
                                  {flexRender(cell.column.columnDef.cell, cell.getContext())}

                                  {/* Coming Soon Overlay */}
                                  {isHovered && isComingSoon && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-[var(--solar)] font-bold text-xs rounded-md">
                                      <FaInfoCircle className="mr-1" />
                                      Coming Soon
                                    </div>
                                  )}
                                </td>
                              ))}
                            </tr>
                          );
                        })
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
