import { create } from 'zustand';
import { DEFAULT_FILTERS } from '@/lib/filter-engine';
import type { FilterState, SortConfig } from '@/lib/types';

interface FilterStore {
  filters: FilterState;
  sortConfig: SortConfig;
  searchDraft: string;
  setFilters: (patch: Partial<FilterState>) => void;
  setQuery: (query: string) => void;
  resetFilters: () => void;
  setSortConfig: (sortConfig: SortConfig) => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  filters: DEFAULT_FILTERS,
  sortConfig: { key: 'marketCapCr', direction: 'desc' },
  searchDraft: '',
  setFilters: (patch) => set((state) => ({ filters: { ...state.filters, ...patch } })),
  setQuery: (query) => set((state) => ({ filters: { ...state.filters, query }, searchDraft: query })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
  setSortConfig: (sortConfig) => set({ sortConfig })
}));
