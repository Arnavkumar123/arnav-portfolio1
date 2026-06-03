import { create } from 'zustand';

export type ChartTimeframe = '1D' | '1W' | '1M' | '3M' | '1Y' | '5Y';
export type IndicatorKey =
  | 'sma20'
  | 'sma50'
  | 'sma200'
  | 'ema12'
  | 'ema26'
  | 'bollinger'
  | 'rsi'
  | 'volumeProfile';

interface ChartStore {
  timeframe: ChartTimeframe;
  activeIndicators: {
    sma20: boolean;
    sma50: boolean;
    sma200: boolean;
    ema12: boolean;
    ema26: boolean;
    bollinger: boolean;
    rsi: boolean;
    volumeProfile: boolean;
  };
  highContrast: boolean;
  showTableView: boolean;
  setTimeframe: (timeframe: ChartTimeframe) => void;
  toggleIndicator: (key: IndicatorKey) => void;
  setHighContrast: (value: boolean) => void;
  setShowTableView: (value: boolean) => void;
}

export const useChartStore = create<ChartStore>((set) => ({
  timeframe: '1Y',
  activeIndicators: {
    sma20: true,
    sma50: true,
    sma200: true,
    ema12: false,
    ema26: false,
    bollinger: true,
    rsi: true,
    volumeProfile: false
  },
  highContrast: false,
  showTableView: false,
  setTimeframe: (timeframe) => set({ timeframe }),
  toggleIndicator: (key) =>
    set((state) => ({
      activeIndicators: {
        ...state.activeIndicators,
        [key]: !state.activeIndicators[key]
      }
    })),
  setHighContrast: (value) => set({ highContrast: value }),
  setShowTableView: (value) => set({ showTableView: value })
}));
