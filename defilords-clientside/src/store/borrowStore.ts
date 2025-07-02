import { create } from 'zustand'

type ViewMode = 'table' | 'grid'

interface BorrowStore {
  view: ViewMode
  setView: (view: ViewMode) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
}

export const useBorrowStore = create<BorrowStore>((set) => ({
  view: 'grid',
  setView: (view) => set({ view }),
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
}))
