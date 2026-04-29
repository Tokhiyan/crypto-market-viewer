import { beforeEach, describe, expect, it } from 'vitest';

import { useCoinStore } from './coinStore';

describe('coinStore', () => {
  beforeEach(() => {
    useCoinStore.setState({
      coins: [],
      loading: false,
      error: null,
    });
  });

  it('stores coins correctly', () => {
    useCoinStore.setState({
      coins: [
        {
          id: 'btc-bitcoin',
          name: 'Bitcoin',
          symbol: 'BTC',
          price: 50000,
          priceChange24h: 2.5,
          geckoId: 'bitcoin',
        },
      ],
    });

    const coins = useCoinStore.getState().coins;

    expect(coins[0].geckoId).toBe('bitcoin');
  });

  it('returns empty coins array when no coins exist', () => {
    const coins = useCoinStore.getState().coins;

    expect(coins).toEqual([]);
  });
});
