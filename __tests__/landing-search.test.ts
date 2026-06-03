import { describe, expect, it } from 'vitest';
import { generateMockStocks } from '@/lib/mock-data-generator';
import { getLandingMatches, resolveLandingStock } from '@/lib/landing-search';

describe('landing search', () => {
  const stocks = generateMockStocks(5000);

  it('resolves direct symbol searches', () => {
    expect(resolveLandingStock(stocks, 'TCS')?.symbol).toBe('TCS');
  });

  it('resolves company name searches', () => {
    expect(resolveLandingStock(stocks, 'TCS Limited')?.symbol).toBe('TCS');
  });

  it('resolves analyse chip labels to a stock', () => {
    expect(resolveLandingStock(stocks, 'Avantel')?.symbol).toBe('TCS');
  });

  it('returns filtered matches for live suggestions', () => {
    const matches = getLandingMatches(stocks, 'infy');
    expect(matches[0]?.symbol).toBe('INFY');
  });
});
