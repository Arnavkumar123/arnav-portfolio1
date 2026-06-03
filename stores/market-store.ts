import { create } from 'zustand';
import type { ConnectionStatus, Stock, WebSocketUpdate } from '@/lib/types';

interface MarketStore {
  selectedSymbol: string;
  watchlist: string[];
  connectionStatus: ConnectionStatus;
  offline: boolean;
  lastUpdate: WebSocketUpdate | null;
  setSelectedSymbol: (symbol: string) => void;
  toggleWatchlist: (symbol: string) => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setOffline: (offline: boolean) => void;
  applyUpdate: (update: WebSocketUpdate) => void;
  isWatched: (symbol: string) => boolean;
}

export const useMarketStore = create<MarketStore>((set, get) => ({
  selectedSymbol: 'TCS',
  watchlist: ['TCS', 'RELIANCE', 'INFY'],
  connectionStatus: 'connected',
  offline: false,
  lastUpdate: null,
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
  toggleWatchlist: (symbol) =>
    set((state) => ({
      watchlist: state.watchlist.includes(symbol)
        ? state.watchlist.filter((item) => item !== symbol)
        : [...state.watchlist, symbol]
    })),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setOffline: (offline) => set({ offline }),
  applyUpdate: (update) => set({ lastUpdate: update }),
  isWatched: (symbol) => get().watchlist.includes(symbol)
}));

export function patchStockWithUpdate(stock: Stock, update: WebSocketUpdate): Stock {
  if (stock.symbol !== update.symbol) return stock;
  return {
    ...stock,
    price: update.price,
    changePercent: update.changePercent,
    volume: update.volume,
    updatedAt: new Date(update.timestamp).toISOString()
  };
}
