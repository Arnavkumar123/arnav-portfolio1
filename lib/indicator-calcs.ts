import type { PricePoint, IndicatorSeries } from './types';

function average(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function calculateSMA(values: number[], period: number) {
  return values.map((_, index) => {
    if (index + 1 < period) return Number.NaN;
    const slice = values.slice(index + 1 - period, index + 1);
    return average(slice);
  });
}

export function calculateEMA(values: number[], period: number) {
  const result: number[] = [];
  const multiplier = 2 / (period + 1);
  values.forEach((value, index) => {
    if (index === 0) {
      result.push(value);
      return;
    }
    const previous = result[index - 1] ?? value;
    result.push((value - previous) * multiplier + previous);
  });
  return result;
}

export function calculateRSI(values: number[], period = 14) {
  const result = Array<number>(values.length).fill(Number.NaN);
  if (values.length <= period) return result;

  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= period; i += 1) {
    const change = values[i] - values[i - 1];
    gain += Math.max(change, 0);
    loss += Math.max(-change, 0);
  }

  let avgGain = gain / period;
  let avgLoss = loss / period;
  result[period] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);

  for (let i = period + 1; i < values.length; i += 1) {
    const change = values[i] - values[i - 1];
    avgGain = (avgGain * (period - 1) + Math.max(change, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-change, 0)) / period;
    result[i] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);
  }

  return result;
}

export function calculateBollingerBands(values: number[], period = 20, stdDev = 2) {
  const middle = calculateSMA(values, period);
  const upper = values.map((_, index) => {
    if (index + 1 < period) return Number.NaN;
    const slice = values.slice(index + 1 - period, index + 1);
    const mean = average(slice);
    const variance = average(slice.map((value) => (value - mean) ** 2));
    return mean + Math.sqrt(variance) * stdDev;
  });
  const lower = values.map((_, index) => {
    if (index + 1 < period) return Number.NaN;
    const slice = values.slice(index + 1 - period, index + 1);
    const mean = average(slice);
    const variance = average(slice.map((value) => (value - mean) ** 2));
    return mean - Math.sqrt(variance) * stdDev;
  });
  return { upper, middle, lower };
}

export function calculateVolumeProfile(candles: PricePoint[], bins = 12) {
  const closes = candles.map((candle) => candle.close);
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const step = (max - min) / bins || 1;
  const profile = Array.from({ length: bins }, (_, index) => ({
    price: min + step * index,
    volume: 0
  }));

  candles.forEach((candle) => {
    const bucket = Math.min(bins - 1, Math.max(0, Math.floor((candle.close - min) / step)));
    profile[bucket].volume += candle.volume;
  });

  return profile;
}

export function buildIndicatorSeries(candles: PricePoint[]): IndicatorSeries {
  const closes = candles.map((candle) => candle.close);
  const bollinger = calculateBollingerBands(closes, 20, 2);
  return {
    sma20: calculateSMA(closes, 20),
    sma50: calculateSMA(closes, 50),
    sma200: calculateSMA(closes, 200),
    ema12: calculateEMA(closes, 12),
    ema26: calculateEMA(closes, 26),
    rsi14: calculateRSI(closes, 14),
    bollingerUpper: bollinger.upper,
    bollingerMiddle: bollinger.middle,
    bollingerLower: bollinger.lower,
    volumeProfile: calculateVolumeProfile(candles)
  };
}
