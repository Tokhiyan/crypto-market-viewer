import type { ICoinGeckoCoin, IMarketChartPoint } from '@/types/coin';
import { ENV } from '@/config/env';

export const fetchCoinGeckoCoins = async (): Promise<ICoinGeckoCoin[]> => {
  const response = await fetch(`${ENV.coinGeckoApiUrl}/coins/list`, {
    headers: {
      'x-cg-demo-api-key': ENV.coinGeckoApiKey,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch CoinGecko coins');
  }

  return response.json();
};

export const fetchMarketChart = async (
  coinGeckoId: string,
  days: number,
  signal?: AbortSignal
): Promise<IMarketChartPoint[]> => {
  const response = await fetch(
    `${ENV.coinGeckoApiUrl}/coins/${coinGeckoId}/market_chart?vs_currency=usd&days=${days}`,
    {
      signal,
      headers: {
        'x-cg-demo-api-key': ENV.coinGeckoApiKey,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch market chart');
  }

  const data = await response.json();

  return data.prices.map(([timestamp, price]: [number, number]) => ({
    timestamp,
    price,
  }));
};
