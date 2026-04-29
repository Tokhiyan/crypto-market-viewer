import { useState } from 'react';

import { useChartStore } from '@/store/chartStore';
import { useCoinStore } from '@/store/coinStore';
import { useUIStore } from '@/store/uiStore';
import { useShallow } from 'zustand/react/shallow';

import styles from './styles.module.scss';

const PercentChange = ({ value }: { value: number }) => {
  const isNegative = value < 0;
  return (
    <span className={isNegative ? styles.red : styles.green}>
      {isNegative ? '-' : '+'}
      {Math.abs(value).toFixed(2)}%
    </span>
  );
};

export const CoinList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { coins, loading } = useCoinStore(
    useShallow((state) => ({ coins: state.coins, loading: state.loading }))
  );

  const { setCoin, loadChart } = useChartStore(
    useShallow((state) => ({
      setCoin: state.setCoin,
      loadChart: state.loadChart,
    }))
  );

  const openModal = useUIStore((state) => state.openChart);

  const totalPages = Math.ceil(coins.length / itemsPerPage);
  const currentCoins = coins.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleRowClick = (geckoId?: string | null) => {
    if (!geckoId) return;
    openModal();
    setCoin(geckoId);
    loadChart(geckoId, 7);
  };

  if (loading) return <div className={styles.loader}>Loading...</div>;

  return (
    <div className={`${styles.wrapper} ${styles.orderList}`}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ASSET</th>
            <th>Price</th>
            <th>
              24<span>H</span>%
            </th>
          </tr>
        </thead>
        <tbody>
          {currentCoins.map((coin) => (
            <tr
              key={coin.id}
              className={styles.row}
              onClick={() => handleRowClick(coin.geckoId)}
            >
              <td className={styles.tdAsset}>
                <div>
                  <div className={styles.iconPlaceholder}>
                    {coin.symbol[0].toUpperCase()}
                  </div>
                  <div className={styles.coinInfo}>
                    <div className={styles.name}>{coin.name}</div>
                    <div className={styles.symbol}>
                      {coin.symbol.toUpperCase()}
                    </div>
                  </div>
                </div>
              </td>
              <td>
                {coin.price
                  .toLocaleString('ru-RU', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })
                  .replace(',', '.')}
                $
              </td>
              <td>
                <PercentChange value={coin.priceChange24h} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        <button
          className={styles.pageBtn}
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          ←
        </button>
        <span className={styles.pageText}>
          {currentPage} / {totalPages}
        </span>
        <button
          className={styles.pageBtn}
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          →
        </button>
      </div>
    </div>
  );
};
