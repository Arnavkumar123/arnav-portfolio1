import { describe, expect, it } from 'vitest';
import { simulatePriceUpdate } from '@/lib/price-simulator';

describe('price simulator', () => {
  it('returns a shaped websocket update payload', () => {
    const update = simulatePriceUpdate({ symbol: 'TCS', price: 1000, volume: 5000 });
    expect(update.symbol).toBe('TCS');
    expect(update.price).toBeGreaterThan(0);
    expect(update.timestamp).toBeGreaterThan(0);
  });
});
