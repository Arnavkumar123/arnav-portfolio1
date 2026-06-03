'use client';

import { memo } from 'react';
import { formatCompactNumber } from '@/lib/formatters';

export const VolumeCell = memo(function VolumeCell({ value }: { value: number }) {
  return <span className="font-mono tabular-nums text-slate-700">{formatCompactNumber(value)}</span>;
});
