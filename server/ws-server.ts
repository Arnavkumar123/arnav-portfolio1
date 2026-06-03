import { WebSocketServer } from 'ws';
import { generateMockStocks } from '../lib/mock-data-generator';
import { simulatePriceUpdate } from '../lib/price-simulator';

const port = Number(process.env.WS_PORT ?? 3001);
const wss = new WebSocketServer({ port });
const stocks = generateMockStocks(5000);

console.log(`WebSocket simulation listening on ws://localhost:${port}`);

wss.on('connection', (socket) => {
  const interval = setInterval(() => {
    const stock = stocks[Math.floor(Math.random() * stocks.length)];
    const update = simulatePriceUpdate({ symbol: stock.symbol, price: stock.price, volume: stock.volume });
    socket.send(JSON.stringify(update));
  }, 2000);

  socket.on('close', () => clearInterval(interval));
});
