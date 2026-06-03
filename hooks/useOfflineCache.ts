import { openDB } from 'idb';
import type { Stock } from '@/lib/types';

const DB_NAME = 'stock-screener-cache';
const STORE_NAME = 'universe';

async function getDb() {
  return openDB(DB_NAME, 1, {
    upgrade(database) {
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME);
      }
    }
  });
}

export async function loadCachedStocks() {
  const db = await getDb();
  return (await db.get(STORE_NAME, 'stocks')) as Stock[] | undefined;
}

export async function saveCachedStocks(stocks: Stock[]) {
  const db = await getDb();
  await db.put(STORE_NAME, stocks, 'stocks');
}
