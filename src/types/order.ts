export interface IPendingOrder {
  id: string;
  coinId: string;
  coinName: string;
  targetPrice: number;
  quantity: number;
  createdAt: number;
}

export interface IExecutedOrder extends IPendingOrder {
  executionPrice: number;
  executedAt: number;
}
