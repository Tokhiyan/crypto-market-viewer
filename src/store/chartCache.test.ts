import { describe, expect, it } from 'vitest';

import { useChartStore } from './chartStore';

describe('chart cache', () => {
  it('stores chart data in cache', () => {
    useChartStore.setState({
      cache: {},
    });

    const key = 'bitcoin-7';

    const data = {
      data: [{ time: 123, price: 50000 }],
    };

    useChartStore.setState((state) => ({
      cache: {
        ...state.cache,
        [key]: data,
      },
    }));

    expect(useChartStore.getState().cache[key]).toEqual(data);
  });
});
