import { useState } from 'react';

import { OrderForm } from '@/components/OrderForm';
import { PriceChartModal } from '@/components/PriceChartModal';
import { OrderHistory } from './OrderHistory';
import { CoinList } from './OrderList';
import { PendingOrders } from './PendingOrders';
import styles from './styles.module.scss';

type TabType = 'LIST' | 'PENDING' | 'HISTORY';

export const OrderTabs = () => {
  const [activeTab, setActiveTab] = useState<TabType>('LIST');

  return (
    <div className={styles.container}>
      {activeTab === 'LIST' ? (
        <>
          <OrderForm />
          <PriceChartModal />
        </>
      ) : (
        ''
      )}

      <div>
        <div className={styles.tabsHeader}>
          <button
            className={`${styles.tabBtn} ${activeTab === 'LIST' ? styles.active : ''}`}
            onClick={() => setActiveTab('LIST')}
          >
            Market List
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'PENDING' ? styles.active : ''}`}
            onClick={() => setActiveTab('PENDING')}
          >
            Pending
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'HISTORY' ? styles.active : ''}`}
            onClick={() => setActiveTab('HISTORY')}
          >
            History
          </button>
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'LIST' && <CoinList />}
          {activeTab === 'PENDING' && <PendingOrders />}
          {activeTab === 'HISTORY' && <OrderHistory />}
        </div>
      </div>
    </div>
  );
};
