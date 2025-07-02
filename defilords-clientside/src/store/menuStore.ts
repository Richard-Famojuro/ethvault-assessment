import { create } from 'zustand';

type MenuState = {
  openMenu: boolean;
  collapsed: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  toggleCollapse: () => void;
};

export const useMenuStore = create<MenuState>((set) => ({
  openMenu: false,
  collapsed: false,
  toggleMenu: () => set((state) => ({ openMenu: !state.openMenu })),
  closeMenu: () => set({ openMenu: false }),
  toggleCollapse: () => set((state) => ({ collapsed: !state.collapsed })),
}));

