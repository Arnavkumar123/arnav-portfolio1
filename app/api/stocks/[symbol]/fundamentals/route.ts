import { NextResponse } from 'next/server';
import { generateMockStocks, generateStockDetail } from '@/lib/mock-data-generator';

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  const stock = generateMockStocks(5000).find((item) => item.symbol === params.symbol);
  if (!stock) {
    return NextResponse.json({ success: false, error: { code: 'NOT_FOUND', message: 'Fundamentals not found' } }, { status: 404 });
  }
  const detail = generateStockDetail(stock);

  return NextResponse.json({
    success: true,
    data: detail.fundamentals,
    meta: {
      total: 1,
      page: 1,
      pageSize: 1,
      timestamp: new Date().toISOString(),
      executionTimeMs: 0
    }
  });
}
