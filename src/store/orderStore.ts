import toast from 'react-hot-toast';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { IExecutedOrder, IPendingOrder } from '@/types/order.ts';
import { shouldExecuteOrder } from '../utils/orderEngine.ts';

export type OrderStore = {
  pendingOrders: IPendingOrder[];
  pendingByCoin: Record<string, IPendingOrder[]>;
  executedOrders: IExecutedOrder[];
  previousPrices: Record<string, number>;
  pollingError: string | null;

  addOrder: (order: IPendingOrder) => void;
  setPreviousPrice: (coinId: string, price: number) => void;
  executeOrdersForCoin: (coinId: string, currentPrice: number) => void;
  setPollingError: (error: string | null) => void;
  cancelOrder: (id: string) => void;
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      pendingOrders: [],
      pendingByCoin: {},
      executedOrders: [],
      previousPrices: {},
      pollingError: null,

      addOrder: (order) =>
        set((state) => {
          const updated = [...state.pendingOrders, order];
          toast.success('Order added successfully');
          return {
            pendingOrders: updated,
            pendingByCoin: {
              ...state.pendingByCoin,
              [order.coinId]: [
                ...(state.pendingByCoin[order.coinId] || []),
                order,
              ],
            },
          };
        }),

      cancelOrder: (orderId) =>
        set((state) => {
          toast.success('Order cancelled');
          const orderToCancel = state.pendingOrders.find(
            (order) => order.id === orderId
          );

          if (!orderToCancel) return state;

          const updatedPendingOrders = state.pendingOrders.filter(
            (order) => order.id !== orderId
          );

          const coinId = orderToCancel.coinId;

          const updatedPendingByCoin = {
            ...state.pendingByCoin,
            [coinId]: (state.pendingByCoin[coinId] || []).filter(
              (order) => order.id !== orderId
            ),
          };

          return {
            pendingOrders: updatedPendingOrders,
            pendingByCoin: updatedPendingByCoin,
          };
        }),

      setPreviousPrice: (coinId, price) =>
        set((state) => ({
          previousPrices: {
            ...state.previousPrices,
            [coinId]: price,
          },
        })),

      executeOrdersForCoin: (coinId, currentPrice) =>
        set((state) => {
          const previousPrice = state.previousPrices[coinId];

          if (previousPrice === undefined) return state;

          const coinOrders = state.pendingByCoin[coinId] || [];

          if (coinOrders.length === 0) return state;

          const executedOrders: IExecutedOrder[] = [];
          const remainingOrders: IPendingOrder[] = [];

          for (const order of coinOrders) {
            const FORCE_EXECUTE = false;

            const shouldExecute =
              FORCE_EXECUTE ||
              shouldExecuteOrder(
                previousPrice,
                currentPrice,
                order.targetPrice
              );

            if (shouldExecute) {
              executedOrders.push({
                ...order,
                executionPrice: currentPrice,
                executedAt: Date.now(),
              });

              toast.success(`Order executed at ${currentPrice}`);
            } else {
              remainingOrders.push(order);
            }
          }

          return {
            pendingByCoin: {
              ...state.pendingByCoin,
              [coinId]: remainingOrders,
            },

            pendingOrders: state.pendingOrders.filter((order) => {
              const isExecuted = executedOrders.some(
                (executedOrder) => executedOrder.id === order.id
              );

              return !(order.coinId === coinId && isExecuted);
            }),

            executedOrders: [...state.executedOrders, ...executedOrders],
          };
        }),

      setPollingError: (error) => set({ pollingError: error }),
    }),
    {
      name: 'order-storage',
      partialize: (state) => ({
        pendingOrders: state.pendingOrders,
        pendingByCoin: state.pendingByCoin,
        executedOrders: state.executedOrders,
      }),
    }
  )
);
