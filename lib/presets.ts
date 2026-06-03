import type { FilterPreset } from './types';

export const FILTER_PRESETS: FilterPreset[] = [
  {
    name: 'Value Stocks',
    description: 'Low P/E, strong ROE, healthy dividend yield.',
    filters: {
      maxPe: 15,
      minRoe: 15,
      maxDebtEquity: 0.5,
      minDividendYield: 2
    }
  },
  {
    name: 'Growth Momentum',
    description: 'Revenue growth, profit growth and technical strength.',
    filters: {
      minRevenueGrowth: 20,
      minProfitGrowth: 20,
      minRsi: 40,
      maxRsi: 70,
      priceAboveSma50: true
    }
  },
  {
    name: 'Large Cap Quality',
    description: 'Large market cap and resilient profitability.',
    filters: {
      minMarketCapCr: 20_000,
      minRoce: 15,
      minPromoterHolding: 50
    }
  },
  {
    name: 'Technical Breakout',
    description: 'Trend continuation with price and volume confirmation.',
    filters: {
      priceAboveSma200: true,
      minRsi: 50,
      maxRsi: 70
    }
  }
];
