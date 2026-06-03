import { NextResponse } from 'next/server';
import { generateMockStocks, generateStockDetail } from '@/lib/mock-data-generator';

export async function GET(_: Request, { params }: { params: { symbol: string } }) {
  const stock = generateMockStocks(5000).find((item) => item.symbol === params.symbol);
  if (!stock) {
    return NextResponse.json({ success: false, error: { code: 'NOT_FOUND', message: 'History not found' } }, { status: 404 });
  }
  const detail = generateStockDetail(stock);

  return NextResponse.json({
    success: true,
    data: detail.history,
    meta: {
      total: detail.history.length,
      page: 1,
      pageSize: detail.history.length,
      timestamp: new Date().toISOString(),
      executionTimeMs: 0
    }
  });
}
