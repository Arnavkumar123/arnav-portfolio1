import { NextResponse } from 'next/server';
import { INDICES } from '@/lib/constants';
import { generateMockStocks } from '@/lib/mock-data-generator';

export async function GET() {
  const stocks = generateMockStocks(5000);
  const data = INDICES.map((index, position) => ({
    name: index,
    constituents: stocks.slice(position * 25, position * 25 + 25).map((stock) => stock.symbol)
  }));

  return NextResponse.json({
    success: true,
    data,
    meta: {
      total: data.length,
      page: 1,
      pageSize: data.length,
      timestamp: new Date().toISOString(),
      executionTimeMs: 0
    }
  });
}
