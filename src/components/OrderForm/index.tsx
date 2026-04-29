import { useMemo, useState } from 'react';

import { useCoinStore } from '@/store/coinStore';
import { useOrderStore } from '@/store/orderStore';
import { nanoid } from 'nanoid';

import styles from './styles.module.scss';

export const OrderForm = () => {
  const coins = useCoinStore((state) => state.coins);
  const addOrder = useOrderStore((state) => state.addOrder);

  const [selectedCoinId, setSelectedCoinId] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const isValid = useMemo(() => {
    return (
      selectedCoinId !== '' && Number(targetPrice) > 0 && Number(quantity) > 0
    );
  }, [selectedCoinId, targetPrice, quantity]);

  const handleSubmit = () => {
    if (!isValid) return;

    const selectedCoin = coins.find((c) => c.id === selectedCoinId);
    if (!selectedCoin) return;

    addOrder({
      id: nanoid(),
      coinId: selectedCoin.id,
      coinName: selectedCoin.name,
      targetPrice: Number(targetPrice),
      quantity: Number(quantity),
      createdAt: Date.now(),
    });

    setTargetPrice('');
    setQuantity('');
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Place Limit Order</h2>

      <div className={styles.field}>
        <label>Asset</label>
        <select
          value={selectedCoinId}
          onChange={(e) => setSelectedCoinId(e.target.value)}
          className={styles.select}
        >
          <option value="" disabled>
            Select coin
          </option>
          {coins.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name} ({coin.symbol.toUpperCase()})
            </option>
          ))}
        </select>
      </div>

      <div className={styles.inputRow}>
        <div className={styles.field}>
          <label>Target Price</label>
          <div className={styles.inputWrapper}>
            <input
              type="number"
              placeholder="0.00"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              className={styles.input}
            />
            <span className={styles.unit}>USD</span>
          </div>
        </div>

        <div className={styles.field}>
          <label>Quantity</label>
          <input
            type="number"
            placeholder="0.00"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className={styles.button}
        disabled={!isValid}
      >
        Place Buy Order
      </button>
    </div>
  );
};
