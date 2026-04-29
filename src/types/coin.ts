export interface ICoin {
  id: string;
  name: string;
  symbol: string;
  price: number;
  geckoId?: string | null;
  priceChange24h: number;
}
export interface IGeckoCoinResponse {
  id: string;
  symbol: string;
  price_change_percentage_24h: number;
}
export interface ICoinPaprikaQuoteUSD {
  price: number;
  volume_24h: number;
  volume_24h_change_24h: number;
  market_cap: number;
  market_cap_change_24h: number;
  percent_change_15m: number;
  percent_change_30m: number;
  percent_change_1h: number;
  percent_change_6h: number;
  percent_change_12h: number;
  percent_change_24h: number;
  percent_change_7d: number;
  percent_change_30d: number;
  percent_change_1y: number;
  ath_price: number;
  ath_date: string;
  percent_from_price_ath: number;
}

export interface ICoinPaprikaTicker {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  total_supply: number;
  max_supply: number;
  beta_value: number;
  first_data_at: string;
  last_updated: string;
  quotes: {
    USD: ICoinPaprikaQuoteUSD;
  };
}

export interface ICoinGeckoCoin {
  id: string;
  symbol: string;
  name: string;
}

export interface IMarketChartPoint {
  timestamp: number;
  price: number;
}
