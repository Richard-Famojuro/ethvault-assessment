import React from 'react'
import LendTable from './LendTable'
import LendGrid from './LendGrid'
import { useLendStore } from '@/store/LendStore'



const Lend = ({ collapsed }: { collapsed: boolean }) => {
  const { view } = useLendStore()

  return (
    <div className={`w-full ${collapsed ? 'block opacity-100' : 'hidden opacity-0'}`}>
      {view === 'table' ? <LendTable /> : <LendGrid />}
    </div>
  )
}

export default Lend
