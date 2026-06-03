export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  key: keyof Stock;
  direction: SortDirection;
}

export interface PricePoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  industry: string;
  exchange: 'NSE' | 'BSE';
  price: number;
  changePercent: number;
  marketCapCr: number;
  pe: number;
  bookValue: number;
  dividendYield: number;
  roce: number;
  roe: number;
  faceValue: number;
  debtEquity: number;
  revenueGrowth: number;
  profitGrowth: number;
  promoterHolding: number;
  volume: number;
  avgVolume: number;
  rsi: number;
  sma20: number;
  sma50: number;
  sma200: number;
  updatedAt: string;
  watchlist: boolean;
  rating: 'A' | 'B' | 'C';
}

export interface StockDetail extends Stock {
  description: string;
  website: string;
  history: PricePoint[];
  fundamentals: {
    revenue: number;
    profit: number;
    equity: number;
    debt: number;
    cash: number;
  };
}

export interface FilterState {
  query: string;
  sectors: string[];
  industries: string[];
  exchanges: Array<'NSE' | 'BSE'>;
  minMarketCapCr: number | null;
  maxMarketCapCr: number | null;
  minPe: number | null;
  maxPe: number | null;
  minRoe: number | null;
  minRoce: number | null;
  maxDebtEquity: number | null;
  minDividendYield: number | null;
  minRevenueGrowth: number | null;
  minProfitGrowth: number | null;
  minPromoterHolding: number | null;
  minRsi: number | null;
  maxRsi: number | null;
  priceAboveSma50: boolean;
  priceAboveSma200: boolean;
  watchlistOnly: boolean;
  recentlyUpdated: boolean;
}

export interface FilterPreset {
  name: string;
  description: string;
  filters: Partial<FilterState>;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  meta: {
    total: number;
    page: number;
    pageSize: number;
    timestamp: string;
    executionTimeMs: number;
  };
  error?: {
    code: string;
    message: string;
  };
}

export type ConnectionStatus = 'connected' | 'reconnecting' | 'disconnected';

export interface WebSocketUpdate {
  symbol: string;
  price: number;
  changePercent: number;
  volume: number;
  timestamp: number;
}

export interface IndicatorSeries {
  sma20: number[];
  sma50: number[];
  sma200: number[];
  ema12: number[];
  ema26: number[];
  rsi14: number[];
  bollingerUpper: number[];
  bollingerMiddle: number[];
  bollingerLower: number[];
  volumeProfile: Array<{ price: number; volume: number }>;
}
