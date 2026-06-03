export function simulatePriceUpdate(stock: { symbol: string; price: number; volume: number }) {
  const delta = (Math.random() - 0.5) * 0.02;
  return {
    symbol: stock.symbol,
    price: Number((stock.price * (1 + delta)).toFixed(2)),
    changePercent: Number((delta * 100).toFixed(2)),
    volume: Math.max(1, Math.round(stock.volume * (0.98 + Math.random() * 0.04))),
    timestamp: Date.now()
  };
}
