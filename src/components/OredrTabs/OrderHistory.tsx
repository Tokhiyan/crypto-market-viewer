import { memo, useState } from 'react';

import { useOrderStore } from '@/store/orderStore';

import styles from './styles.module.scss';

export const OrderHistory = memo(() => {
  const executedOrders = useOrderStore((state) => state.executedOrders);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(executedOrders.length / itemsPerPage);
  const currentOrders = executedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (executedOrders.length === 0) {
    return <div className={styles.empty}>No executed orders yet</div>;
  }

  return (
    <div className={`${styles.wrapper} ${styles.orderHistory}`}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>COIN</th>
            <th>TARGET</th>
            <th>EXECUTED</th>
            <th>TIME</th>
          </tr>
        </thead>
        <tbody>
          {currentOrders.map((order) => (
            <tr key={order.id} className={styles.row}>
              <td>
                <div className={styles.coinName}>
                  <b>{order.coinName}</b>
                </div>
              </td>
              <td>${order.targetPrice.toLocaleString()}</td>
              <td className={`${styles.green}`}>
                <b>${order.executionPrice.toLocaleString()}</b>
              </td>
              <td>
                <span>{formatDate(order.executedAt)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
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
      )}
    </div>
  );
});
