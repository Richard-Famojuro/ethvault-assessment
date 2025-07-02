import React from 'react'
import StrategyTable from './StrategyTable'
import StrategyGrid from './StrategyGrid'
import { useStrategyStore } from '@/store/strategyStore'


const Strategy = ({ collapsed }: { collapsed: boolean }) => {
  const { view } = useStrategyStore()

  return (
    <div className={`w-full ${collapsed ? 'block opacity-100' : 'hidden opacity-0'}`}>
      {view === 'table' ? <StrategyTable /> : <StrategyGrid />}
    </div>
  )
}

export default Strategy
