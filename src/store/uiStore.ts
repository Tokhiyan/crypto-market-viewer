import { create } from 'zustand';

type State = {
  isChartOpen: boolean;
  openChart: () => void;
  closeChart: () => void;
};

export const useUIStore = create<State>((set) => ({
  isChartOpen: false,
  openChart: () => set({ isChartOpen: true }),
  closeChart: () => set({ isChartOpen: false }),
}));
