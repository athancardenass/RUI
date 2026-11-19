import { create } from 'zustand';

/** Polite screen-reader announcements for changes that are already visible on screen. */
interface AnnouncerState {
  message: string;
  announce: (message: string) => void;
}

export const useAnnouncer = create<AnnouncerState>((set) => ({
  message: '',
  // Clearing first makes a repeated message read out again.
  announce: (message) => {
    set({ message: '' });
    setTimeout(() => set({ message }), 60);
  },
}));
