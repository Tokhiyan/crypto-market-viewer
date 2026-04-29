import { useEffect } from 'react';

import { useCoinStore } from '@/store/coinStore.ts';
import { Toaster } from 'react-hot-toast';

import { usePricePolling } from '@/hooks/usePricePolling.ts';
import { OrderTabs } from '@/components/OredrTabs';

export const App = () => {
  usePricePolling();

  useEffect(() => {
    useCoinStore.getState().loadCoins();
  }, []);

  return (
    <div className="app">
      <Toaster position="top-center" />
      <OrderTabs />
    </div>
  );
};

export default App;
