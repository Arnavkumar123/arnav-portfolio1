import type { FilterState, SortConfig, Stock } from './types';
import { formatShortDate } from './formatters';

export const DEFAULT_FILTERS: FilterState = {
  query: '',
  sectors: [],
  industries: [],
  exchanges: [],
  minMarketCapCr: null,
  maxMarketCapCr: null,
  minPe: null,
  maxPe: null,
  minRoe: null,
  minRoce: null,
  maxDebtEquity: null,
  minDividendYield: null,
  minRevenueGrowth: null,
  minProfitGrowth: null,
  minPromoterHolding: null,
  minRsi: null,
  maxRsi: null,
  priceAboveSma50: false,
  priceAboveSma200: false,
  watchlistOnly: false,
  recentlyUpdated: false
};

type Predicate = (stock: Stock) => boolean;

function textPredicate(query: string): Predicate {
  const needle = query.trim().toLowerCase();
  if (!needle) return () => true;
  return (stock) =>
    [stock.symbol, stock.name, stock.sector, stock.industry, stock.exchange]
      .join(' ')
      .toLowerCase()
      .includes(needle);
}

function rangePredicate(min: number | null, max: number | null, getValue: (stock: Stock) => number): Predicate {
  return (stock) => {
    const value = getValue(stock);
    if (min !== null && value < min) return false;
    if (max !== null && value > max) return false;
    return true;
  };
}

function listPredicate<T extends string>(selected: T[], getValue: (stock: Stock) => string): Predicate {
  if (!selected.length) return () => true;
  const allowed = new Set(selected);
  return (stock) => allowed.has(getValue(stock) as T);
}

function booleanPredicate(flag: boolean, getValue: (stock: Stock) => boolean): Predicate {
  if (!flag) return () => true;
  return (stock) => getValue(stock);
}

function reorderedPredicates(predicates: Predicate[], stocks: Stock[]) {
  const sample = stocks.slice(0, 250);
  return predicates
    .map((predicate) => {
      const passCount = sample.reduce((count, stock) => count + (predicate(stock) ? 1 : 0), 0);
      return { predicate, selectivity: passCount / Math.max(sample.length, 1) };
    })
    .sort((a, b) => a.selectivity - b.selectivity)
    .map((item) => item.predicate);
}

export function buildPredicates(filters: FilterState): Predicate[] {
  return [
    textPredicate(filters.query),
    listPredicate(filters.sectors, (stock) => stock.sector),
    listPredicate(filters.industries, (stock) => stock.industry),
    listPredicate(filters.exchanges, (stock) => stock.exchange),
    rangePredicate(filters.minMarketCapCr, filters.maxMarketCapCr, (stock) => stock.marketCapCr),
    rangePredicate(filters.minPe, filters.maxPe, (stock) => stock.pe),
    rangePredicate(filters.minRoe, null, (stock) => stock.roe),
    rangePredicate(filters.minRoce, null, (stock) => stock.roce),
    rangePredicate(null, filters.maxDebtEquity, (stock) => stock.debtEquity),
    rangePredicate(filters.minDividendYield, null, (stock) => stock.dividendYield),
    rangePredicate(filters.minRevenueGrowth, null, (stock) => stock.revenueGrowth),
    rangePredicate(filters.minProfitGrowth, null, (stock) => stock.profitGrowth),
    rangePredicate(filters.minPromoterHolding, null, (stock) => stock.promoterHolding),
    rangePredicate(filters.minRsi, filters.maxRsi, (stock) => stock.rsi),
    booleanPredicate(filters.priceAboveSma50, (stock) => stock.price > stock.sma50),
    booleanPredicate(filters.priceAboveSma200, (stock) => stock.price > stock.sma200),
    booleanPredicate(filters.watchlistOnly, (stock) => stock.watchlist),
    booleanPredicate(filters.recentlyUpdated, (stock) => Date.now() - new Date(stock.updatedAt).getTime() < 1000 * 60 * 15)
  ];
}

export function filterStocks(stocks: Stock[], filters: FilterState, sortConfig?: SortConfig) {
  const predicates = reorderedPredicates(buildPredicates(filters), stocks);
  const filtered = stocks.filter((stock) => predicates.every((predicate) => predicate(stock)));

  if (!sortConfig) return filtered;

  return [...filtered].sort((left, right) => {
    const leftValue = left[sortConfig.key];
    const rightValue = right[sortConfig.key];
    if (leftValue === rightValue) return 0;
    const direction = sortConfig.direction === 'asc' ? 1 : -1;
    return leftValue > rightValue ? direction : -direction;
  });
}

export function getAppliedFilterCount(filters: FilterState) {
  return Object.entries(filters).reduce((count, [key, value]) => {
    if (key === 'query' && typeof value === 'string' && value.trim()) return count + 1;
    if (Array.isArray(value) && value.length) return count + 1;
    if (typeof value === 'number') return count + 1;
    if (value === true) return count + 1;
    return count;
  }, 0);
}

export function getFilterSummary(filters: FilterState) {
  const summary: string[] = [];
  if (filters.query.trim()) summary.push(`Search: ${filters.query.trim()}`);
  if (filters.sectors.length) summary.push(`Sectors: ${filters.sectors.join(', ')}`);
  if (filters.minPe !== null || filters.maxPe !== null) summary.push('P/E range');
  if (filters.priceAboveSma50) summary.push('Price above SMA 50');
  if (filters.priceAboveSma200) summary.push('Price above SMA 200');
  if (filters.watchlistOnly) summary.push('Watchlist only');
  if (filters.recentlyUpdated) summary.push('Recently updated');
  return summary.length ? summary.join(' • ') : 'All stocks';
}

export function buildStatusAnnouncement(filters: FilterState, filteredCount: number, totalCount: number) {
  const label = filteredCount === totalCount ? 'Showing all stocks' : `Showing ${filteredCount} of ${totalCount} stocks`;
  return `${label}. ${getFilterSummary(filters)}.`;
}

export function isRecentlyUpdated(stock: Stock) {
  return Date.now() - new Date(stock.updatedAt).getTime() < 1000 * 60 * 15;
}

export function getUpdatedLabel(stock: Stock) {
  return `${stock.symbol} updated ${formatShortDate(stock.updatedAt)}`;
}
