'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Bell, Download, ExternalLink, FileText, NotebookPen, Star, Users } from 'lucide-react';
import { DataGrid } from './data-grid';
import { ErrorBoundary } from './error-boundary';
import { FilterPanel } from './filter-panel';
import { SiteHeader } from './site-header';
import { StockChart } from './stock-chart';
import { Button } from './ui';
import { DASHBOARD_TABS, FEATURED_SYMBOLS } from '@/lib/constants';
import { useChartStore } from '@/stores/chart-store';
import { useMarketStore } from '@/stores/market-store';
import { useStockScreener } from '@/hooks/useStockScreener';
import { useWebSocket } from '@/hooks/useWebSocket';
import { generateStockDetail } from '@/lib/mock-data-generator';
import { buildStatusAnnouncement } from '@/lib/filter-engine';
import { useFilterStore } from '@/stores/filter-store';
import { formatCompactNumber, formatCurrency, formatPercent } from '@/lib/formatters';

export function Dashboard() {
  const router = useRouter();
  const selectedSymbol = useMarketStore((state) => state.selectedSymbol);
  const watchlist = useMarketStore((state) => state.watchlist);
  const toggleWatchlist = useMarketStore((state) => state.toggleWatchlist);
  const offline = useMarketStore((state) => state.offline);
  const setSelectedSymbol = useMarketStore((state) => state.setSelectedSymbol);
  const setTimeframe = useChartStore((state) => state.setTimeframe);
  const filters = useFilterStore((state) => state.filters);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setOffline = useMarketStore((state) => state.setOffline);
  const { stocks, allStocks, isLoading } = useStockScreener({ enabled: true });
  useWebSocket({ enabled: true });
  const [activeTab, setActiveTab] = useState<(typeof DASHBOARD_TABS)[number]>('Chart');
  const [chartView, setChartView] = useState<'Price' | 'PE Ratio' | 'More'>('Price');
  const [note, setNote] = useState('Track earnings, guidance, and technical levels here.');

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, [setOffline]);

  const selectedStock = useMemo(() => {
    const candidate = stocks.find((stock) => stock.symbol === selectedSymbol) ?? allStocks.find((stock) => stock.symbol === selectedSymbol) ?? stocks[0] ?? allStocks[0];
    return candidate ? generateStockDetail(candidate) : null;
  }, [allStocks, selectedSymbol, stocks]);

  const featuredStocks = useMemo(
    () =>
      FEATURED_SYMBOLS.map((symbol) => allStocks.find((stock) => stock.symbol === symbol) ?? stocks.find((stock) => stock.symbol === symbol))
        .filter((stock): stock is NonNullable<typeof stock> => Boolean(stock)),
    [allStocks, stocks]
  );

  const peerStocks = useMemo(() => {
    if (!selectedStock) return [];
    return allStocks
      .filter((stock) => stock.symbol !== selectedStock.symbol && stock.sector === selectedStock.sector)
      .slice(0, 6);
  }, [allStocks, selectedStock]);

  const announcement = buildStatusAnnouncement(filters, stocks.length, 5000);

  const exportStocks = () => {
    const rows = ['symbol,name,sector,price,changePercent,marketCapCr'];
    stocks.forEach((stock) => {
      rows.push(
        [
          stock.symbol,
          stock.name.replace(/,/g, ' '),
          stock.sector,
          stock.price,
          stock.changePercent,
          stock.marketCapCr
        ].join(',')
      );
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'stock-universe.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const renderTabBody = () => {
    if (!selectedStock) return null;

    switch (activeTab) {
      case 'Analysis':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Business summary</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{selectedStock.description}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Momentum</p>
                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <p>RSI: {selectedStock.rsi.toFixed(1)}</p>
                  <p>SMA 50: {formatCurrency(selectedStock.sma50, 0)}</p>
                  <p>SMA 200: {formatCurrency(selectedStock.sma200, 0)}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Quality</p>
                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <p>ROE: {formatPercent(selectedStock.roe, 1)}</p>
                  <p>ROCE: {formatPercent(selectedStock.roce, 1)}</p>
                  <p>Promoter holding: {formatPercent(selectedStock.promoterHolding, 1)}</p>
                </div>
              </div>
            </div>
          </section>
        );
      case 'Peers':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-slate-500">
              <Users className="h-4 w-4" /> Peers
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {peerStocks.map((peer) => (
                <div key={peer.symbol} className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-lg font-semibold text-ink">{peer.symbol}</p>
                  <p className="text-sm text-slate-500">{peer.name}</p>
                  <p className="mt-3 text-sm text-slate-700">Price: {formatCurrency(peer.price, 0)}</p>
                  <p className="text-sm text-slate-700">P/E: {peer.pe.toFixed(1)}</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'Quarters':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Quarterly trend</h3>
            <table className="mt-4 min-w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-[0.22em] text-slate-500">
                <tr>
                  <th className="py-2">Quarter</th>
                  <th className="py-2">Revenue</th>
                  <th className="py-2">Profit</th>
                  <th className="py-2">Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {['Q1', 'Q2', 'Q3', 'Q4'].map((quarter, index) => (
                  <tr key={quarter}>
                    <td className="py-3 font-medium">{quarter}</td>
                    <td className="py-3">{formatCompactNumber(selectedStock.marketCapCr * (0.18 + index * 0.02))} Cr</td>
                    <td className="py-3">{formatCompactNumber(selectedStock.marketCapCr * (0.03 + index * 0.01))} Cr</td>
                    <td className="py-3">{(18 + index * 2).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        );
      case 'Profit & Loss':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Profit & Loss</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {[
                ['Revenue', selectedStock.marketCapCr * 0.24],
                ['EBIT', selectedStock.marketCapCr * 0.08],
                ['PAT', selectedStock.marketCapCr * 0.05],
                ['Margin', `${(selectedStock.roe / 2).toFixed(1)}%`]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{typeof value === 'number' ? `${formatCompactNumber(value)} Cr` : value}</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'Balance Sheet':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Balance Sheet</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                ['Assets', selectedStock.marketCapCr * 0.52],
                ['Liabilities', selectedStock.marketCapCr * 0.31],
                ['Equity', selectedStock.marketCapCr * 0.21]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{formatCompactNumber(value as number)} Cr</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'Cash Flow':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Cash Flow</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                ['Operating', selectedStock.marketCapCr * 0.06],
                ['Investing', -selectedStock.marketCapCr * 0.02],
                ['Financing', selectedStock.marketCapCr * 0.01]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{formatCompactNumber(value as number)} Cr</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'Ratios':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Ratios</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                ['P/E', selectedStock.pe.toFixed(1)],
                ['ROE', formatPercent(selectedStock.roe, 1)],
                ['ROCE', formatPercent(selectedStock.roce, 1)],
                ['Debt/Equity', selectedStock.debtEquity.toFixed(2)],
                ['Dividend Yield', formatPercent(selectedStock.dividendYield, 2)],
                ['Promoter Holding', formatPercent(selectedStock.promoterHolding, 1)]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'Investors':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Investors</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {[
                ['Promoter', selectedStock.promoterHolding],
                ['FII', 17.4],
                ['DII', 15.3],
                ['Public', 100 - selectedStock.promoterHolding - 17.4 - 15.3]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{(value as number).toFixed(1)}%</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'Documents':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-xl font-semibold text-ink">Documents</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {['Annual report', 'Quarterly results', 'Shareholding pattern', 'Investor presentation'].map((doc) => (
                <button key={doc} type="button" className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-4 text-left transition-colors hover:border-brand-300 hover:bg-brand-50">
                  <span>{doc}</span>
                  <ArrowUpRight className="h-4 w-4 text-brand-500" />
                </button>
              ))}
            </div>
          </section>
        );
      case 'Notebook':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-xl font-semibold text-ink">
              <NotebookPen className="h-5 w-5 text-brand-500" />
              Notebook
            </div>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="mt-4 min-h-[180px] w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-500"
            />
          </section>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-shell">
        <SiteHeader />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">Loading stock universe...</div>
        </main>
      </div>
    );
  }

  if (!selectedStock) {
    return (
      <div className="min-h-screen bg-shell">
        <SiteHeader />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">No matching stocks found for the current filters.</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#edf3fb_0%,#eef3f9_50%,#f6f8fc_100%)]">
      <SiteHeader />
      <main className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4 rounded-2xl bg-white/80 px-4 py-3 text-sm text-slate-600 shadow-soft">
          <span className="sr-only" aria-live="polite">
            {announcement}
          </span>
          {announcement}
        </div>

        {offline && (
          <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 shadow-soft">
            Working offline - prices may be stale.
          </div>
        )}

        <div className="mb-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-soft">
          <div className="flex items-center gap-2 overflow-x-auto">
            {featuredStocks.map((stock) => (
              <button
                key={stock.symbol}
                type="button"
                onClick={() => {
                  setSelectedSymbol(stock.symbol);
                  setQuery(stock.symbol);
                  setActiveTab('Analysis');
                  router.push(`/stock/${stock.symbol}`);
                }}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                {stock.symbol}
              </button>
            ))}
            <span className="ml-auto whitespace-nowrap text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Showing {formatCompactNumber(stocks.length)} stocks
            </span>
          </div>
        </div>

        <div className="mb-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-soft">
          <div className="flex items-center gap-2 overflow-x-auto text-sm">
            {DASHBOARD_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={
                  activeTab === tab
                    ? 'rounded-full bg-brand-50 px-4 py-2 font-semibold text-brand-700'
                    : 'rounded-full px-4 py-2 text-slate-500 hover:bg-slate-50'
                }
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(360px,0.9fr)]">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{selectedStock.symbol}</p>
                <h1 className="text-4xl font-semibold tracking-tight text-ink">{selectedStock.name}</h1>
                <div className="mt-3 flex flex-wrap gap-6 text-sm text-brand-600">
                  <a href={selectedStock.website} className="inline-flex items-center gap-2 hover:underline">
                    <ExternalLink className="h-4 w-4" />
                    {selectedStock.website.replace('https://', '')}
                  </a>
                  <span>BSE: 532540</span>
                  <span>NSE: {selectedStock.symbol}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-start justify-end gap-3">
                <div className="rounded-2xl bg-slate-50 px-4 py-3 text-right">
                  <div className="text-2xl font-semibold text-ink">{formatCurrency(selectedStock.price, 0)}</div>
                  <div className={selectedStock.changePercent >= 0 ? 'text-positive' : 'text-negative'}>{formatPercent(selectedStock.changePercent, 2)}</div>
                  <p className="text-xs text-slate-500">11 May - close price</p>
                </div>
                <Button type="button" className="border border-slate-300 bg-white text-slate-700 hover:bg-slate-50" onClick={exportStocks}>
                  <Download className="mr-2 h-4 w-4" />
                  EXPORT TO EXCEL
                </Button>
                <Button type="button" className="bg-brand-500 text-white hover:bg-brand-600" onClick={() => toggleWatchlist(selectedStock.symbol)}>
                  <Star className="mr-2 h-4 w-4" />
                  {watchlist.includes(selectedStock.symbol) ? 'FOLLOWING' : 'FOLLOW'}
                </Button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 lg:grid-cols-3">
              {[
                ['Market Cap', `${selectedStock.marketCapCr.toLocaleString('en-IN')} Cr`],
                ['Current Price', formatCurrency(selectedStock.price, 0)],
                ['High / Low', `${formatCurrency(selectedStock.price * 1.2, 0)} / ${formatCurrency(selectedStock.price * 0.8, 0)}`],
                ['Stock P/E', selectedStock.pe.toFixed(1)],
                ['Book Value', formatCurrency(selectedStock.bookValue, 0)],
                ['Dividend Yield', formatPercent(selectedStock.dividendYield, 2)]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 px-4 py-4">
                  <div className="text-sm text-slate-500">{label}</div>
                  <div className="mt-1 text-xl font-semibold text-ink">{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <input className="min-w-[280px] flex-1 rounded-2xl border border-slate-300 px-4 py-4 outline-none focus:border-brand-500" placeholder="eg. Promoter holding" />
              <Button type="button" className="border border-brand-500 bg-white text-brand-700 hover:bg-brand-50" onClick={() => setActiveTab('Ratios')}>
                <NotebookPen className="mr-2 h-4 w-4" />
                EDIT RATIOS
              </Button>
            </div>
          </article>

          <aside className="space-y-4">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">About</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {selectedStock.description} This responsive screener keeps the live universe fast, filterable, and chart-ready.
              </p>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Key Points</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p><strong className="text-ink">Revenue Breakup Q3FY26</strong> - BFSI: 31.9%</p>
                <p><strong className="text-ink">ROE</strong> - {selectedStock.roe.toFixed(1)}%</p>
                <p><strong className="text-ink">ROCE</strong> - {selectedStock.roce.toFixed(1)}%</p>
                <p><strong className="text-ink">Promoter Holding</strong> - {selectedStock.promoterHolding.toFixed(1)}%</p>
                <a href="#" className="inline-block text-brand-600 hover:underline">READ MORE</a>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Connection</h2>
              <p className="mt-3 text-sm text-slate-600">The dashboard is wired for live WebSocket price streaming, offline cache fallback, and requestAnimationFrame batched updates.</p>
            </section>
          </aside>
        </div>

        {activeTab === 'Chart' ? (
          <section className="mt-4 grid gap-4 xl:grid-cols-[320px_minmax(0,1.4fr)_minmax(360px,0.9fr)]">
            <ErrorBoundary title="Filter panel failed" fallbackHint="The filter controls could not be rendered.">
              <FilterPanel />
            </ErrorBoundary>

            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 pb-3 text-sm text-slate-500">
                  {[
                    ['1M', '1M'],
                    ['6M', '1Y'],
                    ['1Yr', '1Y'],
                    ['3Yr', '5Y'],
                    ['5Yr', '5Y'],
                    ['10Yr', '5Y'],
                    ['Max', '5Y']
                  ].map(([label, timeframe], index) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setTimeframe(timeframe as Parameters<typeof setTimeframe>[0])}
                      className={index === 2 ? 'rounded-xl bg-brand-50 px-4 py-2 text-brand-700' : 'rounded-xl px-4 py-2 hover:bg-slate-50'}
                    >
                      {label}
                    </button>
                  ))}
                  <div className="ml-auto flex items-center gap-2">
                    {(['Price', 'PE Ratio', 'More'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setChartView(mode)}
                        className={chartView === mode ? 'rounded-xl bg-brand-50 px-4 py-2 text-brand-700' : 'rounded-xl px-4 py-2 hover:bg-slate-50'}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                {chartView === 'Price' ? (
                  <ErrorBoundary title="Stock chart failed" fallbackHint="The chart area could not be loaded.">
                    <StockChart stock={selectedStock} history={selectedStock.history} />
                  </ErrorBoundary>
                ) : chartView === 'PE Ratio' ? (
                  <div className="grid gap-4 p-4 md:grid-cols-2">
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Valuation</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">P/E {selectedStock.pe.toFixed(1)}</p>
                      <p className="mt-2 text-sm text-slate-600">Current price: {formatCurrency(selectedStock.price, 0)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Relative strength</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">RSI {selectedStock.rsi.toFixed(1)}</p>
                      <p className="mt-2 text-sm text-slate-600">ROE {formatPercent(selectedStock.roe, 1)} • ROCE {formatPercent(selectedStock.roce, 1)}</p>
                    </div>
                    <div className="rounded-2xl bg-brand-50 p-5 md:col-span-2">
                      <p className="text-sm uppercase tracking-[0.24em] text-brand-700">Peer compare</p>
                      <div className="mt-3 grid gap-3 md:grid-cols-3">
                        {peerStocks.slice(0, 3).map((peer) => (
                          <div key={peer.symbol} className="rounded-xl bg-white p-4">
                            <p className="font-semibold text-ink">{peer.symbol}</p>
                            <p className="text-sm text-slate-500">{peer.pe.toFixed(1)} P/E</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 p-4 md:grid-cols-3">
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Volume</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">{formatCompactNumber(selectedStock.volume)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Watchlist</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">{watchlist.includes(selectedStock.symbol) ? 'Tracked' : 'Add'}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Updated</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">{new Date(selectedStock.updatedAt).toLocaleDateString('en-IN')}</p>
                    </div>
                  </div>
                )}
              </div>

              <ErrorBoundary title="Grid failed" fallbackHint="The results table could not be loaded.">
                <DataGrid stocks={stocks} />
              </ErrorBoundary>
            </div>

            <aside className="space-y-4">
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-slate-500">
                  <Bell className="h-4 w-4" /> Alerts
                </div>
                <p className="mt-3 text-sm text-slate-600">Real-time WebSocket price streaming, flashing cells, and offline cache fallback are active.</p>
              </section>
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-slate-500">
                  <FileText className="h-4 w-4" /> Notes
                </div>
                <p className="mt-3 text-sm text-slate-600">Use the dashboard tabs to switch between analysis, peers, ratios, documents, and notebook views.</p>
              </section>
            </aside>
          </section>
        ) : (
          renderTabBody()
        )}
      </main>
    </div>
  );
}
