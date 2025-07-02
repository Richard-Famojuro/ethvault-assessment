import React from 'react'
import BorrowTable from './BorrowTable'
import BorrowGrid from './BorrowGrid'
import { useBorrowStore } from '@/store/borrowStore'



const Borrow = ({ collapsed }: { collapsed: boolean }) => {
  const { view } = useBorrowStore()

  return (
    <div className={`w-full ${collapsed ? 'block opacity-100' : 'hidden opacity-0'}`}>
      {view === 'table' ? <BorrowTable /> : <BorrowGrid />}
    </div>
  )
}

export default Borrow
