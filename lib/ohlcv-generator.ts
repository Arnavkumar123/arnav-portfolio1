import type { PricePoint } from './types';

function normalRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function randomGaussian(seed: number) {
  const u1 = Math.max(normalRandom(seed), 1e-6);
  const u2 = normalRandom(seed + 13);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

export function generateOHLCV(startPrice: number, days = 252, volatility = 0.02, avgVolume = 1_000_000): PricePoint[] {
  const candles: PricePoint[] = [];
  let currentPrice = startPrice;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  for (let i = 0; i < days; i += 1) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    const dailyReturn = randomGaussian(i + 1) * volatility;
    const open = currentPrice;
    const close = open * (1 + dailyReturn);
    const high = Math.max(open, close) * (1 + Math.abs(randomGaussian(i + 5)) * 0.01);
    const low = Math.min(open, close) * (1 - Math.abs(randomGaussian(i + 7)) * 0.01);
    const volume = Math.round(avgVolume * (1 + Math.abs(dailyReturn) * 8) * (0.6 + normalRandom(i + 11)));

    candles.push({
      time: Math.floor(date.getTime() / 1000),
      open: round2(open),
      high: round2(high),
      low: round2(low),
      close: round2(close),
      volume
    });

    currentPrice = close;
  }

  return candles;
}
