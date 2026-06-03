import { describe, expect, it } from 'vitest';
import { generateMockStocks, generateStockDetail } from '@/lib/mock-data-generator';

describe('mock data generator', () => {
  it('creates the requested number of stocks', () => {
    const stocks = generateMockStocks(5000);
    expect(stocks).toHaveLength(5000);
    expect(stocks[0]?.symbol).toBeDefined();
  });

  it('creates rich stock detail data', () => {
    const stock = generateMockStocks(1)[0];
    const detail = generateStockDetail(stock);
    expect(detail.history.length).toBeGreaterThan(100);
    expect(detail.fundamentals.revenue).toBeGreaterThan(0);
  });
});
