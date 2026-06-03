import { describe, expect, it } from 'vitest';
import { filterStocks, DEFAULT_FILTERS } from '@/lib/filter-engine';
import type { Stock } from '@/lib/types';

const stocks: Stock[] = [
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services Limited',
    sector: 'Technology',
    industry: 'Technology Services',
    exchange: 'NSE',
    price: 3200,
    changePercent: 1.2,
    marketCapCr: 100000,
    pe: 28,
    bookValue: 250,
    dividendYield: 1.4,
    roce: 30,
    roe: 25,
    faceValue: 1,
    debtEquity: 0.1,
    revenueGrowth: 12,
    profitGrowth: 14,
    promoterHolding: 72,
    volume: 1000000,
    avgVolume: 900000,
    rsi: 60,
    sma20: 3180,
    sma50: 3100,
    sma200: 2800,
    updatedAt: new Date().toISOString(),
    watchlist: true,
    rating: 'A'
  },
  {
    symbol: 'XYZ',
    name: 'XYZ Industries',
    sector: 'Metals',
    industry: 'Metals',
    exchange: 'BSE',
    price: 120,
    changePercent: -2,
    marketCapCr: 900,
    pe: 8,
    bookValue: 40,
    dividendYield: 3.4,
    roce: 11,
    roe: 9,
    faceValue: 10,
    debtEquity: 0.7,
    revenueGrowth: 5,
    profitGrowth: 7,
    promoterHolding: 45,
    volume: 500000,
    avgVolume: 600000,
    rsi: 32,
    sma20: 121,
    sma50: 125,
    sma200: 130,
    updatedAt: new Date().toISOString(),
    watchlist: false,
    rating: 'B'
  }
];

describe('filter engine', () => {
  it('returns the full list for the default filter state', () => {
    expect(filterStocks(stocks, DEFAULT_FILTERS)).toHaveLength(2);
  });

  it('filters by sector and price trend', () => {
    expect(
      filterStocks(stocks, {
        ...DEFAULT_FILTERS,
        sectors: ['Technology'],
        priceAboveSma50: true
      })
    ).toHaveLength(1);
  });

  it('filters by value preset style criteria', () => {
    expect(
      filterStocks(stocks, {
        ...DEFAULT_FILTERS,
        maxPe: 10,
        minDividendYield: 2
      })
    ).toHaveLength(1);
  });
});
