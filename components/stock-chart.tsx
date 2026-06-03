'use client';

import { useEffect, useMemo, useRef } from 'react';
import { createChart, ColorType, CandlestickSeries, LineSeries, type IChartApi, type ISeriesApi, type UTCTimestamp } from 'lightweight-charts';
import clsx from 'clsx';
import { BarChart3, Table } from 'lucide-react';
import { useChartStore, type ChartTimeframe, type IndicatorKey } from '@/stores/chart-store';
import { buildIndicatorSeries } from '@/lib/indicator-calcs';
import type { PricePoint, Stock } from '@/lib/types';
import { Button, Badge } from './ui';
import { useKeyboardNav } from '@/hooks/useKeyboardNav';

interface StockChartProps {
  stock: Stock;
  history: PricePoint[];
}

type ChartSeries = {
  candle: ISeriesApi<'Candlestick'>;
  sma20: ISeriesApi<'Line'>;
  sma50: ISeriesApi<'Line'>;
  sma200: ISeriesApi<'Line'>;
  ema12: ISeriesApi<'Line'>;
  ema26: ISeriesApi<'Line'>;
  bollinger: ISeriesApi<'Line'>;
};

export function StockChart({ stock, history }: StockChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<Partial<ChartSeries>>({});
  const timeframe = useChartStore((state) => state.timeframe);
  const setTimeframe = useChartStore((state) => state.setTimeframe);
  const activeIndicators = useChartStore((state) => state.activeIndicators);
  const showTableView = useChartStore((state) => state.showTableView);
  const setShowTableView = useChartStore((state) => state.setShowTableView);

  const data = useMemo(() => {
    const windowByTimeframe: Record<ChartTimeframe, number> = {
      '1D': 1,
      '1W': 5,
      '1M': 21,
      '3M': 63,
      '1Y': 252,
      '5Y': history.length
    };

    return history.slice(-windowByTimeframe[timeframe]);
  }, [history, timeframe]);
  const chartData = useMemo(() => data.map((point) => ({ ...point, time: point.time as UTCTimestamp })), [data]);
  const indicators = useMemo(() => buildIndicatorSeries(data), [data]);

  useKeyboardNav({
    enabled: !showTableView,
    onLeft: () => {},
    onRight: () => {},
    onEnter: () => {}
  });

  useEffect(() => {
    if (!containerRef.current || chartRef.current) return;

    const chart = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: 420,
      layout: {
        background: { type: ColorType.Solid, color: '#ffffff' },
        textColor: '#1f2937'
      },
      grid: {
        vertLines: { color: '#eef2f7' },
        horzLines: { color: '#eef2f7' }
      },
      crosshair: { mode: 1 },
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false }
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#16a34a',
      downColor: '#ef4444',
      borderVisible: false,
      wickUpColor: '#16a34a',
      wickDownColor: '#ef4444'
    });

    candleSeries.setData(chartData);
    seriesRef.current.candle = candleSeries;
    seriesRef.current.sma20 = chart.addSeries(LineSeries, { color: '#3b82f6', lineWidth: 2 });
    seriesRef.current.sma50 = chart.addSeries(LineSeries, { color: '#f97316', lineWidth: 2 });
    seriesRef.current.sma200 = chart.addSeries(LineSeries, { color: '#8b5cf6', lineWidth: 2 });
    seriesRef.current.ema12 = chart.addSeries(LineSeries, { color: '#06b6d4', lineWidth: 1 });
    seriesRef.current.ema26 = chart.addSeries(LineSeries, { color: '#ec4899', lineWidth: 1 });
    seriesRef.current.bollinger = chart.addSeries(LineSeries, { color: '#64748b', lineWidth: 1, lineStyle: 2 });

    chart.timeScale().fitContent();
    chartRef.current = chart;

    const resize = () => {
      if (!containerRef.current) return;
      chart.applyOptions({ width: containerRef.current.clientWidth });
    };

    const observer = new ResizeObserver(resize);
    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [chartData]);

  useEffect(() => {
    if (!chartRef.current) return;
    seriesRef.current.candle?.setData(chartData);
    const mapSeries = [
      ['sma20', activeIndicators.sma20 ? indicators.sma20 : []],
      ['sma50', activeIndicators.sma50 ? indicators.sma50 : []],
      ['sma200', activeIndicators.sma200 ? indicators.sma200 : []],
      ['ema12', activeIndicators.ema12 ? indicators.ema12 : []],
      ['ema26', activeIndicators.ema26 ? indicators.ema26 : []],
      ['bollinger', activeIndicators.bollinger ? indicators.bollingerMiddle : []]
    ] as const;

    mapSeries.forEach(([key, values]) => {
      const series = seriesRef.current[key];
      if (series) {
        series.setData(
          chartData
            .map((candle, index) => ({
              time: candle.time,
              value: values[index]
            }))
            .filter((point) => Number.isFinite(point.value))
        );
      }
    });
    chartRef.current.timeScale().fitContent();
  }, [activeIndicators, chartData, indicators]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{stock.symbol}</p>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">{stock.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{stock.sector} • {stock.exchange}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-brand-50 text-brand-700">{timeframe}</Badge>
          {(['1D', '1W', '1M', '3M', '1Y', '5Y'] as const).map((value) => (
            <button
              key={value}
              type="button"
              className={clsx('rounded-xl border px-3 py-2 text-sm transition-colors', timeframe === value ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-300 text-slate-600 hover:border-brand-300')}
              onClick={() => setTimeframe(value)}
            >
              {value}
            </button>
          ))}
          <Button type="button" className="border border-slate-300 bg-white text-slate-700 hover:bg-slate-50" onClick={() => setShowTableView(!showTableView)}>
            {showTableView ? <BarChart3 className="mr-2 h-4 w-4" /> : <Table className="mr-2 h-4 w-4" />}
            {showTableView ? 'Chart' : 'Table'}
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        {Object.entries(activeIndicators).map(([key, active]) => (
          <button
            key={key}
            type="button"
            onClick={() => useChartStore.getState().toggleIndicator(key as IndicatorKey)}
            className={clsx('rounded-full border px-3 py-2 uppercase tracking-[0.18em]', active ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-300 text-slate-500')}
          >
            {key}
          </button>
        ))}
      </div>

      {showTableView ? (
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.24em] text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Open</th>
                <th className="px-4 py-3 text-left">High</th>
                <th className="px-4 py-3 text-left">Low</th>
                <th className="px-4 py-3 text-left">Close</th>
                <th className="px-4 py-3 text-left">Volume</th>
              </tr>
            </thead>
            <tbody>
              {data.slice(-10).map((point) => (
                <tr key={point.time} className="border-t border-slate-200">
                  <td className="px-4 py-3">{new Date(point.time * 1000).toLocaleDateString('en-IN')}</td>
                  <td className="px-4 py-3 font-mono">{point.open.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono">{point.high.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono">{point.low.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono">{point.close.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono">{point.volume.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div ref={containerRef} className="mt-4 h-[420px] w-full" />
      )}
    </section>
  );
}
