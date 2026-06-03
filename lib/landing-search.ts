import type { Stock } from './types';
import { LANDING_ANALYSE_TARGETS } from './constants';

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function resolveLandingStock(stocks: Stock[], rawQuery: string): Stock | null {
  const query = normalize(rawQuery);
  if (!query) return null;

  const aliasSymbol = Object.entries(LANDING_ANALYSE_TARGETS).find(([label]) => normalize(label) === query)?.[1];
  if (aliasSymbol) {
    const aliasStock = stocks.find((stock) => stock.symbol.toLowerCase() === aliasSymbol.toLowerCase());
    if (aliasStock) return aliasStock;
  }

  const exactSymbol = stocks.find((stock) => normalize(stock.symbol) === query);
  if (exactSymbol) return exactSymbol;

  const exactName = stocks.find((stock) => normalize(stock.name) === query);
  if (exactName) return exactName;

  const partialSymbol = stocks.find((stock) => normalize(stock.symbol).includes(query));
  if (partialSymbol) return partialSymbol;

  const partialName = stocks.find((stock) => normalize(stock.name).includes(query));
  if (partialName) return partialName;

  return null;
}

export function getLandingMatches(stocks: Stock[], rawQuery: string, limit = 8) {
  const query = normalize(rawQuery);
  if (!query) return [];

  const aliasSymbol = Object.entries(LANDING_ANALYSE_TARGETS).find(([label]) => normalize(label) === query)?.[1];
  const aliasMatches = aliasSymbol ? stocks.filter((stock) => stock.symbol.toLowerCase() === aliasSymbol.toLowerCase()) : [];

  const matches = stocks.filter((stock) => normalize(stock.symbol).includes(query) || normalize(stock.name).includes(query));
  const merged = [...aliasMatches, ...matches].filter((stock, index, array) => array.findIndex((candidate) => candidate.symbol === stock.symbol) === index);

  return merged.slice(0, limit);
}
