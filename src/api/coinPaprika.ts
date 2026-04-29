import { MAX_COINS } from '@/constants';

import type { ICoinPaprikaTicker } from '@/types/coin.ts';
import { ENV } from '@/config/env.ts';

export const fetchTopCoins = async (): Promise<ICoinPaprikaTicker[]> => {
  const response = await fetch(
    `${ENV.coinPaprikaApiUrl}/tickers?limit=${MAX_COINS}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch top coins');
  }

  return response.json();
};

export const fetchCoinPrice = async (coinId: string) => {
  const response = await fetch(`${ENV.coinPaprikaApiUrl}/tickers/${coinId}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch price for ${coinId}`);
  }

  const data = await response.json();

  return data.quotes?.USD?.price ?? null;
};
