import { createColumnHelper } from '@tanstack/react-table';
import type { Stock } from '@/lib/types';
import { ChangeCell } from './change-cell';
import { PriceCell } from './price-cell';
import { VolumeCell } from './volume-cell';

const columnHelper = createColumnHelper<Stock>();

export const stockColumns = [
  columnHelper.accessor('symbol', {
    header: 'Symbol',
    size: 110,
    cell: (info) => <span className="font-semibold tracking-wide text-brand-700">{info.getValue()}</span>
  }),
  columnHelper.accessor('name', {
    header: 'Company',
    size: 220
  }),
  columnHelper.accessor('price', {
    header: 'LTP',
    size: 120,
    cell: (info) => <PriceCell value={info.getValue()} />
  }),
  columnHelper.accessor('changePercent', {
    header: '% Change',
    size: 110,
    cell: (info) => <ChangeCell value={info.getValue()} />
  }),
  columnHelper.accessor('marketCapCr', {
    header: 'Market Cap',
    size: 140,
    cell: (info) => <span className="font-mono tabular-nums">{info.getValue().toLocaleString('en-IN')} Cr</span>
  }),
  columnHelper.accessor('pe', {
    header: 'P/E',
    size: 90
  }),
  columnHelper.accessor('roe', {
    header: 'ROE',
    size: 90
  }),
  columnHelper.accessor('roce', {
    header: 'ROCE',
    size: 90
  }),
  columnHelper.accessor('volume', {
    header: 'Volume',
    size: 120,
    cell: (info) => <VolumeCell value={info.getValue()} />
  })
];
