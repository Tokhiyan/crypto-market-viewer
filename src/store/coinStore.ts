import { fetchCoinGeckoCoins } from '@/api/coinGecko.ts';
import { fetchTopCoins } from '@/api/coinPaprika.ts';
import { create } from 'zustand';

import type {
  ICoin,
  ICoinPaprikaTicker,
  IGeckoCoinResponse,
} from '@/types/coin.ts';

export type CoinStore = {
  coins: ICoin[];
  loading: boolean;
  error: string | null;
  loadCoins: () => Promise<void>;
};

export const useCoinStore = create<CoinStore>((set) => ({
  coins: [],
  loading: false,
  error: null,

  loadCoins: async () => {
    try {
      set({ loading: true, error: null });

      const paprikaResponse = await fetchTopCoins();
      const geckoResponse = await fetchCoinGeckoCoins();

      const paprikaCoins = paprikaResponse as ICoinPaprikaTicker[];
      const geckoCoins = geckoResponse as unknown as IGeckoCoinResponse[];

      const geckoMap = new Map<string, IGeckoCoinResponse>();
      for (const geckoCoin of geckoCoins) {
        if (geckoCoin.symbol)
          geckoMap.set(geckoCoin.symbol.toLowerCase(), geckoCoin);
      }

      const mergedCoins: ICoin[] = paprikaCoins
        .sort((coinA, coinB) => coinA.rank - coinB.rank)
        .map((paprikaCoin) => {
          const symbolKey = paprikaCoin.symbol.toLowerCase();
          const matchedGeckoCoin = geckoMap.get(symbolKey);

          return {
            id: paprikaCoin.id,
            name: paprikaCoin.name,
            symbol: paprikaCoin.symbol,
            price: paprikaCoin.quotes.USD.price,
            geckoId: matchedGeckoCoin?.id ?? null,
            priceChange24h: paprikaCoin.quotes.USD.percent_change_24h,
          };
        });

      set({ coins: mergedCoins, loading: false });
    } catch {
      set({ error: 'Failed to load coins', loading: false });
    }
  },
}));
