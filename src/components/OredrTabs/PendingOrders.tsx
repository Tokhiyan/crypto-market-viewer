import { memo, useState } from 'react';

import { useOrderStore } from '@/store/orderStore';
import { useShallow } from 'zustand/react/shallow';

import styles from './styles.module.scss';

export const PendingOrders = memo(() => {
  const { pendingOrders, cancelOrder } = useOrderStore(
    useShallow((state) => ({
      pendingOrders: state.pendingOrders,
      cancelOrder: state.cancelOrder,
    }))
  );

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(pendingOrders.length / itemsPerPage);
  const currentItems = pendingOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (pendingOrders.length === 0)
    return <div className={styles.empty}>No pending orders</div>;

  return (
    <>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>COIN</th>
            <th>TARGET</th>
            <th>QTY</th>
            <th style={{ textAlign: 'right' }}>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((order) => (
            <tr key={order.id} className={styles.row}>
              <td className={styles.coinName}>{order.coinName}</td>
              <td className={styles.priceBold}>${order.targetPrice}</td>
              <td>{order.quantity}</td>
              <td className={styles.cancelBtnTd}>
                <button
                  className={styles.cancelBtn}
                  onClick={() => cancelOrder(order.id)}
                >
                  Cancel
                </button>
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
    </>
  );
});
