import { useEffect } from 'react';

interface KeyboardNavOptions {
  enabled?: boolean;
  onLeft: () => void;
  onRight: () => void;
  onEnter: () => void;
}

export function useKeyboardNav({ enabled = true, onLeft, onRight, onEnter }: KeyboardNavOptions) {
  useEffect(() => {
    if (!enabled) return;

    const handler = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') onLeft();
      if (event.key === 'ArrowRight') onRight();
      if (event.key === 'Enter') onEnter();
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [enabled, onEnter, onLeft, onRight]);
}
