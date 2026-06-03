import { useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { filterStocks } from '@/lib/filter-engine';
import type { Stock } from '@/lib/types';
import { useFilterStore } from '@/stores/filter-store';
import { patchStockWithUpdate, useMarketStore } from '@/stores/market-store';
import { loadCachedStocks, saveCachedStocks } from './useOfflineCache';

interface UseStockScreenerOptions {
  enabled?: boolean;
  refetchInterval?: number;
}

async function fetchStocks(): Promise<Stock[]> {
  try {
    const response = await fetch('/api/stocks?page=1&pageSize=5000');
    const payload = await response.json();
    const stocks = payload.data as Stock[];
    if (stocks.length) {
      void saveCachedStocks(stocks);
    }
    return stocks;
  } catch {
    const cachedStocks = await loadCachedStocks();
    return cachedStocks ?? [];
  }
}

export function useStockScreener(options: UseStockScreenerOptions = {}) {
  const { enabled = true, refetchInterval = 30_000 } = options;
  const filters = useFilterStore((state) => state.filters);
  const sortConfig = useFilterStore((state) => state.sortConfig);
  const lastUpdate = useMarketStore((state) => state.lastUpdate);
  const queryClient = useQueryClient();

  const { data: allStocks = [], isLoading, error } = useQuery({
    queryKey: ['stocks', 'universe'],
    queryFn: fetchStocks,
    staleTime: 5 * 60 * 1000,
    enabled,
    refetchInterval
  });

  const stocks = useMemo(() => filterStocks(allStocks, filters, sortConfig), [allStocks, filters, sortConfig]);
  const liveStocks = useMemo(() => {
    if (!lastUpdate) return stocks;
    return stocks.map((stock) => patchStockWithUpdate(stock, lastUpdate));
  }, [lastUpdate, stocks]);

  const prefetchStockDetail = (symbol: string) =>
    queryClient.prefetchQuery({
      queryKey: ['stock', symbol, 'detail'],
      queryFn: async () => {
        const response = await fetch(`/api/stocks/${symbol}`);
        return response.json();
      }
    });

  return { stocks: liveStocks, allStocks, isLoading, error, prefetchStockDetail };
}
