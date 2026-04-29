export const shouldExecuteOrder = (
  previousPrice: number,
  currentPrice: number,
  targetPrice: number
) => {
  return previousPrice > targetPrice && currentPrice <= targetPrice;
};
