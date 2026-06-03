import { NextResponse } from 'next/server';
import { generateMockStocks } from '@/lib/mock-data-generator';
import type { ApiEnvelope, Stock } from '@/lib/types';

const stockCache = new Map<string, { data: Stock[]; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000;

export async function GET(request: Request) {
  const startedAt = performance.now();
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get('page') ?? '1');
  const pageSize = Number(searchParams.get('pageSize') ?? '5000');

  const cached = stockCache.get('universe');
  const stocks = cached && Date.now() - cached.timestamp < CACHE_TTL ? cached.data : generateMockStocks(5000);
  if (!cached || Date.now() - cached.timestamp >= CACHE_TTL) {
    stockCache.set('universe', { data: stocks, timestamp: Date.now() });
  }

  const paginated = stocks.slice((page - 1) * pageSize, page * pageSize);
  const payload: ApiEnvelope<Stock[]> = {
    success: true,
    data: paginated,
    meta: {
      total: stocks.length,
      page,
      pageSize,
      timestamp: new Date().toISOString(),
      executionTimeMs: Math.round(performance.now() - startedAt)
    }
  };

  return NextResponse.json(payload);
}
