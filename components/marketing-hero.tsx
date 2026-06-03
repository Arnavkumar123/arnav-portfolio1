'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { BrandWordmark } from './brand-wordmark';
import { LANDING_SUGGESTIONS, LANDING_ANALYSE_TARGETS } from '@/lib/constants';
import type { Stock } from '@/lib/types';
import { getLandingMatches, resolveLandingStock } from '@/lib/landing-search';

export function MarketingHero() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    let active = true;

    const loadStocks = async () => {
      try {
        const response = await fetch('/api/stocks?page=1&pageSize=5000');
        const payload = (await response.json()) as { data?: Stock[] };
        if (active && Array.isArray(payload.data)) {
          setStocks(payload.data);
        }
      } catch {
        if (active) setStocks([]);
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadStocks();

    return () => {
      active = false;
    };
  }, []);

  const results = useMemo(() => getLandingMatches(stocks, query, 8), [query, stocks]);

  const goToStock = (stock: Stock | null) => {
    if (!stock) return;
    router.push(`/stock/${stock.symbol}`);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToStock(resolveLandingStock(stocks, query));
  };

  const handleAnalyseClick = (label: keyof typeof LANDING_ANALYSE_TARGETS) => {
    const symbol = LANDING_ANALYSE_TARGETS[label];
    router.push(`/stock/${symbol}`);
  };

  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center bg-[#edf2f8] px-4">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <BrandWordmark size="lg" />

        <p className="mt-8 max-w-4xl text-[20px] leading-tight text-[#253041] sm:text-[26px] md:text-[32px]">
          Stock analysis and screening tool for investors in India.
        </p>

        <form className="relative mt-14 w-full max-w-[760px]" onSubmit={handleSubmit}>
          <div className="rounded-[10px] border border-[#d1d5db] bg-white px-4 py-3 shadow-[0_1px_0_rgba(255,255,255,0.8)] sm:px-5 sm:py-4">
            <label className="flex items-center gap-4">
              <span className="text-[#6b7280]">
                <Search className="h-7 w-7" strokeWidth={2.2} />
              </span>
              <input
                className="w-full bg-transparent text-[22px] outline-none placeholder:text-[rgba(37,48,65,0.38)] sm:text-[24px]"
                placeholder="Search for company"
                aria-label="Search company"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => window.setTimeout(() => setFocused(false), 120)}
                autoComplete="off"
              />
            </label>
          </div>

          {focused && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-10 overflow-hidden rounded-2xl border border-[#d9dfea] bg-white/95 text-left shadow-[0_24px_50px_rgba(20,24,38,0.12)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 text-xs uppercase tracking-[0.22em] text-slate-500">
                <span>{loading ? 'Loading stocks...' : 'Search Results'}</span>
                <span>{results.length ? `${results.length} matches` : 'No direct match'}</span>
              </div>
              <div className="max-h-72 overflow-auto">
                {(results.length ? results : stocks.slice(0, 6)).map((stock) => (
                  <button
                    key={stock.symbol}
                    type="button"
                    className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-3 text-left transition-colors hover:bg-brand-50/50"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => goToStock(stock)}
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink">{stock.name}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{stock.symbol}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{stock.exchange}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>

        <div className="mt-8 flex flex-col items-center gap-4 sm:mt-9">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[18px] text-[#253041]">
            <span>Or analyse:</span>
            {LANDING_SUGGESTIONS.slice(0, 4).map((name) => (
              <button
                key={name}
                type="button"
                className="rounded-xl border border-[#d1d5db] bg-[#f6f8fb] px-4 py-2 text-[15px] text-[#8b95a3] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors hover:border-brand-300 hover:text-brand-700"
                onClick={() => handleAnalyseClick(name as keyof typeof LANDING_ANALYSE_TARGETS)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {LANDING_SUGGESTIONS.slice(4).map((name) => (
              <button
                key={name}
                type="button"
                className="rounded-xl border border-[#d1d5db] bg-[#f6f8fb] px-4 py-2 text-[15px] text-[#8b95a3] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors hover:border-brand-300 hover:text-brand-700"
                onClick={() => handleAnalyseClick(name as keyof typeof LANDING_ANALYSE_TARGETS)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
