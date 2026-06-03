'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';
import { Search, User } from 'lucide-react';
import { BrandWordmark } from './brand-wordmark';
import { HEADER_SEARCH_SUGGESTIONS } from '@/lib/constants';
import { useFilterStore } from '@/stores/filter-store';
import { useMarketStore } from '@/stores/market-store';

interface SiteHeaderProps {
  showSearch?: boolean;
  compact?: boolean;
}

export function SiteHeader({ showSearch = true, compact = false }: SiteHeaderProps) {
  const router = useRouter();
  const query = useFilterStore((state) => state.filters.query);
  const setQuery = useFilterStore((state) => state.setQuery);
  const connectionStatus = useMarketStore((state) => state.connectionStatus);
  const offline = useMarketStore((state) => state.offline);

  return (
    <header className={clsx('sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur', compact && 'bg-white')}>
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandWordmark size="sm" />
        </Link>

        <nav className="hidden items-center gap-9 pl-6 text-sm font-medium tracking-[0.24em] text-slate-500 md:flex">
          <Link href="/" className="transition-colors hover:text-ink">
            HOME
          </Link>
          <Link href="/dashboard" className="transition-colors hover:text-ink">
            SCREENS
          </Link>
          <button type="button" className="flex items-center gap-2 transition-colors hover:text-ink">
            TOOLS <span aria-hidden="true">⌄</span>
          </button>
        </nav>

        {showSearch && (
          <div className="hidden flex-1 items-center justify-center lg:flex">
            <label className="relative w-full max-w-[360px]">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-300 bg-white px-11 py-3 text-sm outline-none ring-0 transition-shadow focus:border-brand-500 focus:shadow-[0_0_0_4px_rgba(99,102,241,0.1)]"
                placeholder="Search for a company"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                list="stock-suggestions"
              />
              <datalist id="stock-suggestions">
                {HEADER_SEARCH_SUGGESTIONS.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>
          </div>
        )}

        <div className="ml-auto flex w-full items-center justify-end gap-2 lg:w-auto">
          <span className={clsx('hidden rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] sm:inline-flex', connectionStatus === 'connected' && 'bg-emerald-50 text-emerald-700', connectionStatus === 'reconnecting' && 'bg-amber-50 text-amber-700', connectionStatus === 'disconnected' && 'bg-rose-50 text-rose-700')}>
            {offline ? 'Offline' : connectionStatus}
          </span>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium tracking-[0.14em] text-ink transition-colors hover:border-brand-500 sm:px-4 sm:py-3 sm:text-sm sm:tracking-[0.18em]"
          >
            <User className="h-4 w-4 text-brand-500" />
            LOGIN
          </Link>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="rounded-xl border border-brand-500 bg-white px-3 py-2 text-xs font-semibold tracking-[0.14em] text-brand-600 transition-colors hover:bg-brand-50 sm:px-4 sm:py-3 sm:text-sm sm:tracking-[0.18em]"
          >
            GET FREE ACCOUNT
          </button>
        </div>
      </div>
    </header>
  );
}
