import { NextResponse } from 'next/server';
import { FILTER_PRESETS } from '@/lib/presets';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: FILTER_PRESETS,
    meta: {
      total: FILTER_PRESETS.length,
      page: 1,
      pageSize: FILTER_PRESETS.length,
      timestamp: new Date().toISOString(),
      executionTimeMs: 0
    }
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    success: true,
    data: body,
    meta: {
      total: 1,
      page: 1,
      pageSize: 1,
      timestamp: new Date().toISOString(),
      executionTimeMs: 0
    }
  });
}
