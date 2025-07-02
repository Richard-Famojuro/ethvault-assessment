import { create } from 'zustand';
import axios from 'axios';

interface WaitlistState {
  email: string;
  loading: boolean;
  success: boolean;
  error: string | null;
  setEmail: (email: string) => void;
  submitEmail: () => Promise<void>;
}

export const useWaitlistServiceStore = create<WaitlistState>((set, get) => ({
  email: '',
  loading: false,
  success: false,
  error: null,

  setEmail: (email) => set({ email }),

  submitEmail: async () => {
    set({ loading: true, error: null, success: false });
    try {
      const { email } = get();
      await axios.post(`${process.env.NEXT_PUBLIC_WAITLIST_URL}/api/auth/waitlist/`, { email });
      set({ loading: false, success: true });
    } catch (error: any) {
      set({
        loading: false,
        error: error.response?.data?.message || error.message || 'Submission failed',
      });
    }
  },
}));
