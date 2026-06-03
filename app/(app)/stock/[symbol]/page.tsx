import { notFound } from 'next/navigation';
import { StockDetailPage } from '@/components/stock-detail-page';
import { generateMockStocks, generateStockDetail } from '@/lib/mock-data-generator';

interface StockDetailPageProps {
  params: { symbol: string };
}

export default function Page({ params }: StockDetailPageProps) {
  const universe = generateMockStocks(5000);
  const stock = universe.find((item) => item.symbol.toLowerCase() === params.symbol.toLowerCase());

  if (!stock) return notFound();

  const detail = generateStockDetail(stock);
  const peers = universe
    .filter((item) => item.symbol !== stock.symbol && item.sector === stock.sector)
    .slice(0, 8);

  return <StockDetailPage stock={detail} peers={peers} />;
}
