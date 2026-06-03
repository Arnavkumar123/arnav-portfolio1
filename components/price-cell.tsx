'use client';

import clsx from 'clsx';
import { memo } from 'react';
import { formatCurrency } from '@/lib/formatters';

export const PriceCell = memo(function PriceCell({ value, flash }: { value: number; flash?: 'up' | 'down' | null }) {
  return (
    <span className={clsx('font-mono tabular-nums', flash === 'up' && 'animate-[flashGreen_300ms_ease-out]', flash === 'down' && 'animate-[flashRed_300ms_ease-out]')}>
      {formatCurrency(value, 2)}
    </span>
  );
});
