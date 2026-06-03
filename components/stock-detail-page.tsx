'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Bell, Download, ExternalLink, FileText, NotebookPen, Star, Users } from 'lucide-react';
import { SiteHeader } from './site-header';
import { StockChart } from './stock-chart';
import { Button } from './ui';
import { DASHBOARD_TABS } from '@/lib/constants';
import { formatCompactNumber, formatCurrency, formatPercent } from '@/lib/formatters';
import type { Stock, StockDetail } from '@/lib/types';
import { useChartStore } from '@/stores/chart-store';
import { useMarketStore } from '@/stores/market-store';

interface StockDetailPageProps {
  stock: StockDetail;
  peers: Stock[];
}

export function StockDetailPage({ stock, peers }: StockDetailPageProps) {
  const router = useRouter();
  const watchlist = useMarketStore((state) => state.watchlist);
  const toggleWatchlist = useMarketStore((state) => state.toggleWatchlist);
  const setSelectedSymbol = useMarketStore((state) => state.setSelectedSymbol);
  const timeframe = useChartStore((state) => state.timeframe);
  const setTimeframe = useChartStore((state) => state.setTimeframe);
  const [activeTab, setActiveTab] = useState<(typeof DASHBOARD_TABS)[number]>('Chart');
  const [chartMode, setChartMode] = useState<'Price' | 'PE Ratio' | 'More'>('Price');
  const [note, setNote] = useState('Track earnings, guidance, and technical levels here.');

  useEffect(() => {
    setSelectedSymbol(stock.symbol);
  }, [setSelectedSymbol, stock.symbol]);

  const peerRows = useMemo(() => peers.slice(0, 6), [peers]);
  const isWatched = watchlist.includes(stock.symbol);

  const exportCsv = () => {
    const rows = [
      ['symbol', 'name', 'sector', 'price', 'changePercent', 'marketCapCr', 'pe', 'roe', 'roce'],
      [stock.symbol, stock.name, stock.sector, stock.price, stock.changePercent, stock.marketCapCr, stock.pe, stock.roe, stock.roce]
    ];
    const blob = new Blob([rows.map((row) => row.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${stock.symbol}-stock-summary.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const renderTabBody = () => {
    switch (activeTab) {
      case 'Chart':
        return (
          <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_380px]">
            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 pb-3 text-sm text-slate-500">
                  {[
                    ['1M', '1M'],
                    ['6M', '3M'],
                    ['1Yr', '1Y'],
                    ['3Yr', '5Y'],
                    ['5Yr', '5Y'],
                    ['10Yr', '5Y'],
                    ['Max', '5Y']
                  ].map(([label, value]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setTimeframe(value as Parameters<typeof setTimeframe>[0])}
                      className={timeframe === (value as Parameters<typeof setTimeframe>[0]) ? 'rounded-xl bg-brand-50 px-4 py-2 text-brand-700' : 'rounded-xl px-4 py-2 hover:bg-slate-50'}
                    >
                      {label}
                    </button>
                  ))}
                  <div className="ml-auto flex items-center gap-2">
                    {(['Price', 'PE Ratio', 'More'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setChartMode(mode)}
                        className={chartMode === mode ? 'rounded-xl bg-brand-50 px-4 py-2 text-brand-700' : 'rounded-xl px-4 py-2 hover:bg-slate-50'}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                {chartMode === 'Price' ? (
                  <div className="mt-3">
                    <StockChart stock={stock} history={stock.history} />
                  </div>
                ) : chartMode === 'PE Ratio' ? (
                  <div className="grid gap-4 p-4 md:grid-cols-2">
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Valuation</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">P/E {stock.pe.toFixed(1)}</p>
                      <p className="mt-2 text-sm text-slate-600">Current price: {formatCurrency(stock.price, 0)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Relative strength</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">RSI {stock.rsi.toFixed(1)}</p>
                      <p className="mt-2 text-sm text-slate-600">ROE {formatPercent(stock.roe, 1)} • ROCE {formatPercent(stock.roce, 1)}</p>
                    </div>
                    <div className="rounded-2xl bg-brand-50 p-5 md:col-span-2">
                      <p className="text-sm uppercase tracking-[0.24em] text-brand-700">Peer compare</p>
                      <div className="mt-3 grid gap-3 md:grid-cols-3">
                        {peerRows.slice(0, 3).map((peer) => (
                          <button
                            key={peer.symbol}
                            type="button"
                            className="rounded-xl bg-white p-4 text-left transition-colors hover:bg-brand-50"
                            onClick={() => router.push(`/stock/${peer.symbol}`)}
                          >
                            <p className="font-semibold text-ink">{peer.symbol}</p>
                            <p className="text-sm text-slate-500">{peer.pe.toFixed(1)} P/E</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 p-4 md:grid-cols-3">
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Volume</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">{formatCompactNumber(stock.volume)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Watchlist</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">{isWatched ? 'Tracked' : 'Add'}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Updated</p>
                      <p className="mt-3 text-3xl font-semibold text-ink">{new Date(stock.updatedAt).toLocaleDateString('en-IN')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <aside className="space-y-4">
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">About</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {stock.description} This responsive screener keeps the live universe fast, filterable, and chart-ready.
                </p>
              </section>

              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">Key Points</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p><strong className="text-ink">Revenue Breakup Q3FY26</strong> - BFSI: 31.9%</p>
                  <p><strong className="text-ink">ROE</strong> - {stock.roe.toFixed(1)}%</p>
                  <p><strong className="text-ink">ROCE</strong> - {stock.roce.toFixed(1)}%</p>
                  <p><strong className="text-ink">Promoter Holding</strong> - {stock.promoterHolding.toFixed(1)}%</p>
                  <button type="button" className="inline-flex items-center gap-2 text-brand-600 hover:underline" onClick={() => setActiveTab('Analysis')}>
                    READ MORE <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </section>

              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">Connection</h2>
                <p className="mt-3 text-sm text-slate-600">The page is wired for stock-specific charting, analysis, peers, and live-style metric views.</p>
              </section>
            </aside>
          </section>
        );
      case 'Analysis':
        return (
          <section className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Business summary</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{stock.description}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Momentum</p>
                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <p>RSI: {stock.rsi.toFixed(1)}</p>
                  <p>SMA 50: {formatCurrency(stock.sma50, 0)}</p>
                  <p>SMA 200: {formatCurrency(stock.sma200, 0)}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Quality</p>
                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <p>ROE: {formatPercent(stock.roe, 1)}</p>
                  <p>ROCE: {formatPercent(stock.roce, 1)}</p>
                  <p>Promoter holding: {formatPercent(stock.promoterHolding, 1)}</p>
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
              {peerRows.map((peer) => (
                <button key={peer.symbol} type="button" className="rounded-2xl border border-slate-200 p-4 text-left transition-colors hover:border-brand-300 hover:bg-brand-50" onClick={() => router.push(`/stock/${peer.symbol}`)}>
                  <p className="text-lg font-semibold text-ink">{peer.symbol}</p>
                  <p className="text-sm text-slate-500">{peer.name}</p>
                  <p className="mt-3 text-sm text-slate-700">Price: {formatCurrency(peer.price, 0)}</p>
                  <p className="text-sm text-slate-700">P/E: {peer.pe.toFixed(1)}</p>
                </button>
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
                    <td className="py-3">{formatCompactNumber(stock.marketCapCr * (0.18 + index * 0.02))} Cr</td>
                    <td className="py-3">{formatCompactNumber(stock.marketCapCr * (0.03 + index * 0.01))} Cr</td>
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
                ['Revenue', stock.marketCapCr * 0.24],
                ['EBIT', stock.marketCapCr * 0.08],
                ['PAT', stock.marketCapCr * 0.05],
                ['Margin', `${(stock.roe / 2).toFixed(1)}%`]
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
                ['Assets', stock.marketCapCr * 0.52],
                ['Liabilities', stock.marketCapCr * 0.31],
                ['Equity', stock.marketCapCr * 0.21]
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
                ['Operating', stock.marketCapCr * 0.06],
                ['Investing', -stock.marketCapCr * 0.02],
                ['Financing', stock.marketCapCr * 0.01]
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
                ['P/E', stock.pe.toFixed(1)],
                ['ROE', formatPercent(stock.roe, 1)],
                ['ROCE', formatPercent(stock.roce, 1)],
                ['Debt/Equity', stock.debtEquity.toFixed(2)],
                ['Dividend Yield', formatPercent(stock.dividendYield, 2)],
                ['Promoter Holding', formatPercent(stock.promoterHolding, 1)]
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
                ['Promoter', stock.promoterHolding],
                ['FII', 17.4],
                ['DII', 15.3],
                ['Public', 100 - stock.promoterHolding - 17.4 - 15.3]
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

  return (
    <div className="min-h-screen bg-shell">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-slate-500">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-brand-700">{stock.symbol}</span>
                <span>{stock.sector}</span>
                <span>{stock.exchange}</span>
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">{stock.name}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <a href={stock.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-600 hover:underline">
                  <ExternalLink className="h-4 w-4" />
                  {stock.website.replace('https://www.', '').replace('.com', '.com')}
                </a>
                <span className="inline-flex items-center gap-2">
                  BSE: {stock.symbol === 'TCS' ? '532540' : stock.symbol}
                </span>
                <span className="inline-flex items-center gap-2">
                  NSE: {stock.symbol}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" className="border border-slate-300 bg-white text-slate-700 hover:bg-slate-50" onClick={exportCsv}>
                <Download className="mr-2 h-4 w-4" />
                EXPORT TO EXCEL
              </Button>
              <Button
                type="button"
                className="bg-brand-500 text-white hover:bg-brand-600"
                onClick={() => toggleWatchlist(stock.symbol)}
              >
                <Star className="mr-2 h-4 w-4" />
                {isWatched ? 'FOLLOWING' : 'FOLLOW'}
              </Button>
            </div>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_340px]">
            <div className="rounded-3xl border border-slate-200 p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Market Cap</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatCompactNumber(stock.marketCapCr)} Cr.</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Current Price</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatCurrency(stock.price, 0)}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">High / Low</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatCurrency(stock.price * 1.12, 0)} / {formatCurrency(stock.price * 0.88, 0)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_rgba(226,232,240,1)]">
                  <p className="text-sm text-slate-500">Stock P/E</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{stock.pe.toFixed(1)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_rgba(226,232,240,1)]">
                  <p className="text-sm text-slate-500">Book Value</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatCurrency(stock.bookValue, 0)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_rgba(226,232,240,1)]">
                  <p className="text-sm text-slate-500">Dividend Yield</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatPercent(stock.dividendYield, 2)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_rgba(226,232,240,1)]">
                  <p className="text-sm text-slate-500">ROCE</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatPercent(stock.roce, 1)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_rgba(226,232,240,1)]">
                  <p className="text-sm text-slate-500">ROE</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatPercent(stock.roe, 1)}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-[inset_0_0_0_1px_rgba(226,232,240,1)]">
                  <p className="text-sm text-slate-500">Face Value</p>
                  <p className="mt-2 text-xl font-semibold text-ink">{formatCurrency(stock.faceValue, 2)}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <label className="min-w-[280px] flex-1">
                  <span className="mb-2 block text-sm text-slate-500">Add ratio to table</span>
                  <input
                    placeholder="eg. Promoter holding"
                    className="w-full rounded-2xl border border-slate-300 px-4 py-4 outline-none focus:border-brand-500"
                  />
                </label>
                <Button type="button" className="border border-brand-500 bg-white text-brand-700 hover:bg-brand-50" onClick={() => setActiveTab('Ratios')}>
                  <FileText className="mr-2 h-4 w-4" />
                  EDIT RATIOS
                </Button>
              </div>
            </div>

            <aside className="space-y-4">
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-slate-500">
                  <Bell className="h-4 w-4" /> About
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{stock.description}</p>
              </section>

              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-slate-500">
                  <FileText className="h-4 w-4" /> Key Points
                </div>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p><strong className="text-ink">Revenue Breakup Q3FY26</strong> - BFSI: 31.9%</p>
                  <p><strong className="text-ink">ROE</strong> - {stock.roe.toFixed(1)}%</p>
                  <p><strong className="text-ink">ROCE</strong> - {stock.roce.toFixed(1)}%</p>
                  <p><strong className="text-ink">Promoter Holding</strong> - {stock.promoterHolding.toFixed(1)}%</p>
                  <button type="button" className="inline-flex items-center gap-2 text-brand-600 hover:underline" onClick={() => setActiveTab('Analysis')}>
                    READ MORE <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </section>
            </aside>
          </div>
        </section>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-soft">
          <div className="flex min-w-max items-center gap-2 px-4 py-3 text-sm text-slate-500">
            {DASHBOARD_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={activeTab === tab ? 'rounded-xl bg-brand-50 px-4 py-2 font-semibold text-brand-700' : 'rounded-xl px-4 py-2 hover:bg-slate-50 hover:text-ink'}
              >
                {tab}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActiveTab('Analysis')}
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-purple-300 px-4 py-2 font-semibold text-white"
            >
              <Star className="h-4 w-4" />
              AI
            </button>
          </div>
        </div>

        {renderTabBody()}
      </main>
    </div>
  );
}
