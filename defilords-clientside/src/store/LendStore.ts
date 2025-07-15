import { create } from 'zustand';

type ViewMode = 'table' | 'grid';

interface LendStore {
  view: ViewMode;
  setView: (view: ViewMode) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  amount: number | null;
  setAmount: (amount: number) => void;
  selectedVaultIndex: number;
  setSelectedVaultIndex: (index: number) => void;
  simulateClicked: boolean;
  setSimulateClicked: (clicked: boolean) => void;
}

export const useLendStore = create<LendStore>((set) => ({
 
  view: 'grid',
  setView: (view) => set({ view }),
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
  modalOpen: false,
  setModalOpen: (open) => set({ modalOpen: open }),
  amount: null,
  setAmount: (amount) => set({ amount }),
  selectedVaultIndex: 0,
  setSelectedVaultIndex: (index) => set({ selectedVaultIndex: index }),
  simulateClicked: false,
  setSimulateClicked: (clicked) => set({ simulateClicked: clicked }),
}));




