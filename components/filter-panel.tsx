'use client';

import { useMemo } from 'react';
import type { ReactNode } from 'react';
import clsx from 'clsx';
import { Filter as FilterIcon, RotateCcw } from 'lucide-react';
import { Button, Badge, Input } from './ui';
import { EXCHANGES, SECTORS } from '@/lib/constants';
import { FILTER_PRESETS } from '@/lib/presets';
import { getAppliedFilterCount, getFilterSummary } from '@/lib/filter-engine';
import type { FilterState } from '@/lib/types';
import { useFilterStore } from '@/stores/filter-store';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function ToggleChip({
  label,
  active,
  onClick
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
        active ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-300 bg-white text-slate-600 hover:border-brand-300'
      )}
    >
      {label}
    </button>
  );
}

export function FilterPanel() {
  const filters = useFilterStore((state) => state.filters);
  const setFilters = useFilterStore((state) => state.setFilters);
  const resetFilters = useFilterStore((state) => state.resetFilters);
  const appliedCount = getAppliedFilterCount(filters);
  const summary = useMemo(() => getFilterSummary(filters), [filters]);
  const activeChips = useMemo(
    () => [
      filters.query && `Search: ${filters.query}`,
      filters.sectors.map((sector) => `Sector: ${sector}`),
      filters.exchanges.map((exchange) => `Exchange: ${exchange}`),
      filters.priceAboveSma50 && 'Price > SMA 50',
      filters.priceAboveSma200 && 'Price > SMA 200',
      filters.watchlistOnly && 'Watchlist only',
      filters.recentlyUpdated && 'Recently updated'
    ]
      .flat()
      .filter(Boolean) as string[],
    [filters]
  );

  const toggleSectors = (value: string) => {
    const current = filters.sectors;
    setFilters({
      sectors: current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    });
  };

  const toggleExchanges = (value: FilterState['exchanges'][number]) => {
    const current = filters.exchanges;
    setFilters({
      exchanges: current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    });
  };

  return (
    <aside className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-4 shadow-soft lg:sticky lg:top-24">
      <div className="rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 p-4 text-white shadow-soft">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-brand-100">
          <FilterIcon className="h-4 w-4" />
          Filters
        </div>
        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-brand-100">Showing 5,000 stocks</p>
            <p className="text-lg font-semibold">{appliedCount} active filters</p>
          </div>
          <Badge className="bg-white/20 text-white">{appliedCount}</Badge>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <Input
          placeholder="Search symbol or company"
          value={filters.query}
          onChange={(event) => setFilters({ query: event.target.value })}
        />
        <p className="text-sm text-slate-500">{summary}</p>
        <div className="flex flex-wrap gap-2">
          {activeChips.map((chip) => (
            <span key={chip} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              {chip}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTER_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                resetFilters();
                setFilters(preset.filters);
              }}
              className="rounded-full border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <Section title="Classification">
        <div className="flex flex-wrap gap-2">
          {SECTORS.map((sector) => (
            <ToggleChip key={sector} label={sector} active={filters.sectors.includes(sector)} onClick={() => toggleSectors(sector)} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {EXCHANGES.map((exchange) => (
            <ToggleChip
              key={exchange}
              label={exchange}
              active={filters.exchanges.includes(exchange)}
              onClick={() => toggleExchanges(exchange)}
            />
          ))}
        </div>
      </Section>

      <Section title="Fundamentals">
        <label className="block text-sm text-slate-600">
          Minimum P/E
          <Input
            type="number"
            className="mt-2"
            value={filters.minPe ?? ''}
            onChange={(event) => setFilters({ minPe: event.target.value ? Number(event.target.value) : null })}
          />
        </label>
        <label className="block text-sm text-slate-600">
          Minimum ROE
          <Input
            type="number"
            className="mt-2"
            value={filters.minRoe ?? ''}
            onChange={(event) => setFilters({ minRoe: event.target.value ? Number(event.target.value) : null })}
          />
        </label>
        <label className="block text-sm text-slate-600">
          Minimum Market Cap (Cr)
          <Input
            type="number"
            className="mt-2"
            value={filters.minMarketCapCr ?? ''}
            onChange={(event) => setFilters({ minMarketCapCr: event.target.value ? Number(event.target.value) : null })}
          />
        </label>
      </Section>

      <Section title="Technical">
        <label className="block text-sm text-slate-600">
          RSI range
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Input type="number" placeholder="Min" value={filters.minRsi ?? ''} onChange={(event) => setFilters({ minRsi: event.target.value ? Number(event.target.value) : null })} />
            <Input type="number" placeholder="Max" value={filters.maxRsi ?? ''} onChange={(event) => setFilters({ maxRsi: event.target.value ? Number(event.target.value) : null })} />
          </div>
        </label>
        <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
          Price above SMA 50
          <input type="checkbox" checked={filters.priceAboveSma50} onChange={(event) => setFilters({ priceAboveSma50: event.target.checked })} />
        </label>
        <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
          Price above SMA 200
          <input type="checkbox" checked={filters.priceAboveSma200} onChange={(event) => setFilters({ priceAboveSma200: event.target.checked })} />
        </label>
      </Section>

      <Section title="Custom">
        <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
          Watchlist only
          <input type="checkbox" checked={filters.watchlistOnly} onChange={(event) => setFilters({ watchlistOnly: event.target.checked })} />
        </label>
        <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
          Recently updated
          <input type="checkbox" checked={filters.recentlyUpdated} onChange={(event) => setFilters({ recentlyUpdated: event.target.checked })} />
        </label>
      </Section>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          className="flex-1 bg-brand-500 text-white hover:bg-brand-600"
          onClick={() => resetFilters()}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Clear All Filters
        </Button>
      </div>
    </aside>
  );
}
