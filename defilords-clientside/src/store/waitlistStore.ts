import { create } from 'zustand';

type WaitListState = {
  waitlistOpen: boolean;
  togglewaitlist: () => void;
};

export const useWaitlistStore = create<WaitListState>((set) => ({
  waitlistOpen: false,
  togglewaitlist: () => set((state) => ({ waitlistOpen: !state.waitlistOpen })),
}));

