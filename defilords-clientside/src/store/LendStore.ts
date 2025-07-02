import { create } from 'zustand'

type ViewMode = 'table' | 'grid'

interface LendStore {
  view: ViewMode
  setView: (view: ViewMode) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
}

export const useLendStore = create<LendStore>((set) => ({
  view: 'grid',
  setView: (view) => set({ view }),
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
}))
