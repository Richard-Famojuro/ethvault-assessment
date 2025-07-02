import { create } from 'zustand'

type ViewMode = 'table' | 'grid'

interface StrategyStore {
  view: ViewMode
  setView: (view: ViewMode) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
}

export const useStrategyStore = create<StrategyStore>((set) => ({
  view: 'grid',
  setView: (view) => set({ view }),
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
}))
