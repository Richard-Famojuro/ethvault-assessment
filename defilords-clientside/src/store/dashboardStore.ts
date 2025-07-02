import { create } from 'zustand';

type DashboardState = {
  modalOpen: boolean;
  toggleModal: () => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  modalOpen: false,
  toggleModal: () => set((state) => ({ modalOpen: !state.modalOpen })),
}));

