import { useEffect, useRef } from 'react';
import type { WebSocketUpdate } from '@/lib/types';
import { useMarketStore } from '@/stores/market-store';
import { simulatePriceUpdate } from '@/lib/price-simulator';

interface UseWebSocketOptions {
  url?: string;
  enabled?: boolean;
}

function nextBackoff(attempt: number) {
  return Math.min(16_000, 1000 * 2 ** attempt);
}

export function useWebSocket({ url = 'ws://localhost:3001', enabled = true }: UseWebSocketOptions = {}) {
  const socketRef = useRef<WebSocket | null>(null);
  const frameRef = useRef<number | null>(null);
  const bufferRef = useRef<WebSocketUpdate[]>([]);
  const retryRef = useRef(0);
  const setConnectionStatus = useMarketStore((state) => state.setConnectionStatus);
  const applyUpdate = useMarketStore((state) => state.applyUpdate);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let cancelled = false;

    const flushBuffer = () => {
      const pending = bufferRef.current.splice(0);
      pending.forEach((update) => applyUpdate(update));
      frameRef.current = null;
    };

    const scheduleFlush = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(flushBuffer);
    };

    const connect = () => {
      setConnectionStatus('reconnecting');
      try {
        socketRef.current?.close();
      } catch {
        // ignore teardown errors
      }

      const socket = new WebSocket(url);
      socketRef.current = socket;

      socket.onopen = () => {
        retryRef.current = 0;
        setConnectionStatus('connected');
      };

      socket.onmessage = (event) => {
        const payload = JSON.parse(event.data as string) as WebSocketUpdate;
        bufferRef.current.push(payload);
        scheduleFlush();
      };

      socket.onerror = () => {
        setConnectionStatus('disconnected');
      };

      socket.onclose = () => {
        if (cancelled) return;
        setConnectionStatus('reconnecting');
        const delay = nextBackoff(retryRef.current);
        retryRef.current += 1;
        window.setTimeout(connect, delay);
      };
    };

    connect();

    return () => {
      cancelled = true;
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      socketRef.current?.close();
    };
  }, [applyUpdate, enabled, setConnectionStatus, url]);
}

export { simulatePriceUpdate };
