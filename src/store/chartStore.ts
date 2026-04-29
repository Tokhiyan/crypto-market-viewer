import { fetchMarketChart } from '@/api/coinGecko.ts';
import { TIMEFRAMES } from '@/constants';
import { create } from 'zustand';

import type { IChartPoint } from '@/types/chart.ts';

type ChartCache = Record<number, IChartPoint[]>;

export type ChartStore = {
  coinId: string | null;
  timeframe: number;
  currentCoinId: string | null;

  data: IChartPoint[];

  cache: Record<string, ChartCache>;

  loading: boolean;
  error: string | null;

  abortController: AbortController | null;

  setCoin: (coinId: string) => void;
  setTimeframe: (tf: number) => void;

  loadChart: (coinId: string, tf: number) => Promise<void>;
  clearError: () => void;
};

export const useChartStore = create<ChartStore>((set, get) => ({
  coinId: null,
  timeframe: TIMEFRAMES.WEEK,
  currentCoinId: null,

  data: [],
  cache: {},

  loading: false,
  error: null,

  abortController: null,

  setCoin: (coinId) => {
    set({ coinId });
  },

  setTimeframe: (tf) => {
    set({ timeframe: tf });
  },

  loadChart: async (coinId, tf) => {
    const state = get();

    const cached = state.cache?.[coinId]?.[tf];

    if (cached) {
      set({
        data: cached,
        loading: false,
        error: null,
        currentCoinId: coinId,
        timeframe: tf,
      });
      return;
    }

    if (state.loading && state.currentCoinId === coinId) return;

    state.abortController?.abort();

    const controller = new AbortController();

    set({
      loading: true,
      error: null,
      abortController: controller,
      currentCoinId: coinId,
      timeframe: tf,
    });

    try {
      const formatted = await fetchMarketChart(coinId, tf, controller.signal);

      if (controller.signal.aborted) return;

      set((state) => ({
        data: formatted,

        cache: {
          ...state.cache,
          [coinId]: {
            ...(state.cache[coinId] || {}),
            [tf]: formatted,
          },
        },

        loading: false,
        error: null,
      }));
    } catch {
      if (controller.signal.aborted) return;

      set({
        error: 'Failed to load chart',
        loading: false,
      });
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));
