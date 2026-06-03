'use client';

import clsx from 'clsx';
import { memo } from 'react';
import { formatPercent } from '@/lib/formatters';

export const ChangeCell = memo(function ChangeCell({ value }: { value: number }) {
  const positive = value >= 0;
  return <span className={clsx('font-mono tabular-nums', positive ? 'text-positive' : 'text-negative')}>{`${positive ? '+' : ''}${formatPercent(value, 2)}`}</span>;
});
