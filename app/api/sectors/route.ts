import { NextResponse } from 'next/server';
import { generateMockStocks, buildSectorTree } from '@/lib/mock-data-generator';

export async function GET() {
  const stocks = generateMockStocks(5000);
  const data = buildSectorTree(stocks);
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
