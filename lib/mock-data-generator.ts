import { EXCHANGES, HEADER_SEARCH_SUGGESTIONS, INDICES, SECTORS } from './constants';
import { generateOHLCV } from './ohlcv-generator';
import type { Stock, StockDetail } from './types';
import { buildIndicatorSeries } from './indicator-calcs';

const BASE_SYMBOLS = [
  'TCS',
  'RELIANCE',
  'INFY',
  'HDFCBANK',
  'ICICIBANK',
  'SBIN',
  'LT',
  'ITC',
  'WIPRO',
  'BHARTIARTL',
  'AXISBANK',
  'HCLTECH',
  'KOTAKBANK',
  'TITAN',
  'MARUTI',
  'SUNPHARMA',
  'BAJFINANCE',
  'ONGC',
  'TATAMOTORS',
  'ADANIENT'
];

function createSeededRandom(seed: number) {
  let value = seed % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pick<T>(items: readonly T[], random: () => number) {
  return items[Math.floor(random() * items.length)] as T;
}

function round(value: number, fractionDigits = 2) {
  const factor = 10 ** fractionDigits;
  return Math.round(value * factor) / factor;
}

export function generateMockStocks(count = 5000): Stock[] {
  const stocks: Stock[] = [];

  for (let index = 0; index < count; index += 1) {
    const seeded = createSeededRandom(index + 101);
    const isBase = index < BASE_SYMBOLS.length;
    const symbol = isBase ? BASE_SYMBOLS[index] : `STK${String(index + 1).padStart(4, '0')}`;
    const sector = pick(SECTORS, seeded);
    const exchange = pick(EXCHANGES, seeded);
    const marketCapCr = round(400 + seeded() * 25_000, 0);
    const price = round(40 + seeded() * 4_900, 2);
    const pe = round(5 + seeded() * 55, 1);
    const bookValue = round(20 + seeded() * 800, 2);
    const roce = round(5 + seeded() * 42, 1);
    const roe = round(5 + seeded() * 45, 1);
    const debtEquity = round(seeded() * 1.8, 2);
    const revenueGrowth = round(-8 + seeded() * 48, 1);
    const profitGrowth = round(-10 + seeded() * 52, 1);
    const promoterHolding = round(18 + seeded() * 70, 1);
    const volume = Math.round(60_000 + seeded() * 2_500_000);
    const avgVolume = Math.round(volume * (0.8 + seeded() * 0.4));
    const rsi = round(22 + seeded() * 56, 1);
    const sma50 = round(price * (0.96 + seeded() * 0.08), 2);
    const sma200 = round(price * (0.92 + seeded() * 0.12), 2);
    const sma20 = round(price * (0.98 + seeded() * 0.04), 2);
    const changePercent = round(-5 + seeded() * 10, 2);

    stocks.push({
      symbol,
      name: isBase ? `${symbol} Limited` : `${pick(HEADER_SEARCH_SUGGESTIONS, seeded)} ${symbol.slice(-2)}`,
      sector,
      industry: `${sector} Services`,
      exchange,
      price,
      changePercent,
      marketCapCr,
      pe,
      bookValue,
      dividendYield: round(0.2 + seeded() * 4.8, 2),
      roce,
      roe,
      faceValue: 1,
      debtEquity,
      revenueGrowth,
      profitGrowth,
      promoterHolding,
      volume,
      avgVolume,
      rsi,
      sma20,
      sma50,
      sma200,
      updatedAt: new Date(Date.now() - Math.round(seeded() * 1000 * 60 * 30)).toISOString(),
      watchlist: seeded() > 0.85,
      rating: seeded() > 0.7 ? 'A' : seeded() > 0.4 ? 'B' : 'C'
    });
  }

  return stocks;
}

export function generateStockDetail(stock: Stock): StockDetail {
  const history = generateOHLCV(stock.price, 252, 0.022, stock.avgVolume);
  return {
    ...stock,
    description: `${stock.name} operates in the ${stock.sector} sector across the ${stock.exchange} exchange and is part of ${INDICES[0]}.`,
    website: `https://www.${stock.symbol.toLowerCase()}.com`,
    history,
    fundamentals: {
      revenue: Math.round(stock.marketCapCr * 0.28),
      profit: Math.round(stock.marketCapCr * 0.08),
      equity: Math.round(stock.marketCapCr * 0.5),
      debt: Math.round(stock.marketCapCr * stock.debtEquity * 0.12),
      cash: Math.round(stock.marketCapCr * 0.09)
    }
  };
}

export function buildSectorTree(stocks: Stock[]) {
  const sectors = new Map<string, Set<string>>();
  stocks.forEach((stock) => {
    if (!sectors.has(stock.sector)) sectors.set(stock.sector, new Set());
    sectors.get(stock.sector)?.add(stock.industry);
  });

  return Array.from(sectors.entries()).map(([sector, industries]) => ({
    sector,
    industries: Array.from(industries).sort()
  }));
}
