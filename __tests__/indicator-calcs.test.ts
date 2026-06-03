import { describe, expect, it } from 'vitest';
import { calculateBollingerBands, calculateEMA, calculateRSI, calculateSMA } from '@/lib/indicator-calcs';

describe('indicator calculations', () => {
  it('calculates SMA correctly', () => {
    const values = [1, 2, 3, 4, 5];
    expect(calculateSMA(values, 3)).toEqual([NaN, NaN, 2, 3, 4]);
  });

  it('calculates EMA with the original series length', () => {
    const values = [10, 11, 12, 13];
    const ema = calculateEMA(values, 3);
    expect(ema).toHaveLength(4);
    expect(ema[0]).toBe(10);
  });

  it('calculates RSI for a steadily rising series', () => {
    const values = Array.from({ length: 20 }, (_, index) => index + 1);
    const rsi = calculateRSI(values, 14);
    expect(rsi[14]).toBe(100);
  });

  it('calculates Bollinger bands with finite values after the warm-up window', () => {
    const values = Array.from({ length: 30 }, (_, index) => index + 1);
    const bands = calculateBollingerBands(values, 20, 2);
    expect(bands.middle[19]).toBeGreaterThan(0);
    expect(bands.upper[19]).toBeGreaterThan(bands.middle[19]);
    expect(bands.lower[19]).toBeLessThan(bands.middle[19]);
  });
});
