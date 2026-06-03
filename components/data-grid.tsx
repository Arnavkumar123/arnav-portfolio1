'use client';

import { useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import clsx from 'clsx';
import type { Stock } from '@/lib/types';
import { useMarketStore } from '@/stores/market-store';
import { useFilterStore } from '@/stores/filter-store';
import { stockColumns } from './stock-columns';

interface DataGridProps {
  stocks: Stock[];
  onSelectStock?: (symbol: string) => void;
}

export function DataGrid({ stocks, onSelectStock }: DataGridProps) {
  const router = useRouter();
  const selectedSymbol = useMarketStore((state) => state.selectedSymbol);
  const setSelectedSymbol = useMarketStore((state) => state.setSelectedSymbol);
  const setQuery = useFilterStore((state) => state.setQuery);
  const sortConfig = useFilterStore((state) => state.sortConfig);
  const setSortConfig = useFilterStore((state) => state.setSortConfig);
  const parentRef = useRef<HTMLDivElement>(null);

  const columns = useMemo(() => stockColumns, []);
  const table = useReactTable({
    data: stocks,
    columns,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onChange'
  });

  const rows = table.getRowModel().rows;
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 12
  });

  const virtualRows = virtualizer.getVirtualItems();

  if (stocks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500 shadow-soft">
        No stocks match the current filters. Try clearing a few criteria.
      </div>
    );
  }

  return (
    <div ref={parentRef} className="h-[700px] overflow-auto rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="min-w-[980px]">
        <div role="rowgroup" className="sticky top-0 z-10 grid border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
          {table.getFlatHeaders().map((header) => (
            <div
              key={header.id}
              role="columnheader"
              className="cursor-pointer px-4 py-4"
              onClick={() => {
                const columnKey = header.column.id as keyof Stock;
                setSortConfig({
                  key: columnKey,
                  direction: sortConfig.key === columnKey && sortConfig.direction === 'asc' ? 'desc' : 'asc'
                });
              }}
            >
              <span className="inline-flex items-center gap-2">
                {flexRender(header.column.columnDef.header, header.getContext())}
                {sortConfig.key === header.column.id && <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>}
              </span>
            </div>
          ))}
        </div>

        <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
          {virtualRows.map((virtualRow) => {
            const row = rows[virtualRow.index];
            return (
              <div
                key={row.id}
                role="row"
                className={clsx(
                  'absolute left-0 grid w-full border-b border-slate-100 text-sm transition-colors hover:bg-brand-50/40',
                  selectedSymbol === row.original.symbol && 'bg-brand-50/70'
                )}
                style={{
                  transform: `translateY(${virtualRow.start}px)`,
                  gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`
                }}
              onClick={() => {
                setSelectedSymbol(row.original.symbol);
                setQuery(row.original.symbol);
                onSelectStock?.(row.original.symbol);
                router.push(`/stock/${row.original.symbol}`);
              }}
              >
                {row.getVisibleCells().map((cell) => (
                  <div key={cell.id} role="gridcell" className="px-4 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
