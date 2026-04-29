import { useEffect, useRef } from 'react';

import { fetchCoinPrice } from '@/api/coinPaprika.ts';
import { POLLING_INTERVAL } from '@/constants';
import { useOrderStore } from '@/store/orderStore.ts';

export const usePricePolling = () => {
  const intervalRef = useRef<number | null>(null);
  const isPollingRef = useRef(false);

  const pendingOrders = useOrderStore((state) => state.pendingOrders);
  const executeOrdersForCoin = useOrderStore(
    (state) => state.executeOrdersForCoin
  );
  const setPreviousPrice = useOrderStore((state) => state.setPreviousPrice);
  const setPollingError = useOrderStore((state) => state.setPollingError);

  const getActiveCoins = () => {
    const state = useOrderStore.getState();

    return [...new Set(state.pendingOrders.map((order) => order.coinId))];
  };

  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const poll = async () => {
    if (isPollingRef.current || document.hidden) return;

    const coinIds = getActiveCoins();

    if (coinIds.length === 0) {
      stopPolling();
      return;
    }

    isPollingRef.current = true;

    let hasError = false;

    try {
      await Promise.all(
        coinIds.map(async (coinId) => {
          try {
            const currentPrice = await fetchCoinPrice(coinId);

            if (currentPrice == null) return;

            executeOrdersForCoin(coinId, currentPrice);
            setPreviousPrice(coinId, currentPrice);
          } catch {
            hasError = true;
            setPollingError(`Failed to fetch price for ${coinId}`);
          }
        })
      );

      if (!hasError) {
        setPollingError(null);
      }
    } finally {
      isPollingRef.current = false;
    }
  };

  const startPolling = () => {
    if (intervalRef.current || document.hidden) return;

    poll();

    intervalRef.current = setInterval(() => {
      poll();
    }, POLLING_INTERVAL);
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      stopPolling();
    } else if (pendingOrders.length > 0) {
      startPolling();
    }
  };

  useEffect(() => {
    if (pendingOrders.length > 0 && !document.hidden) {
      startPolling();
    } else {
      stopPolling();
    }
  }, [pendingOrders.length]);

  useEffect(() => {
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopPolling();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);
};
