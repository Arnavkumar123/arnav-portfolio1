'use client';

import { Component, type ReactNode } from 'react';

interface Props {
  title: string;
  fallbackHint?: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-900 shadow-soft">
          <p className="font-semibold">{this.props.title}</p>
          <p className="mt-2 text-rose-700">{this.props.fallbackHint ?? 'A feature area crashed, but the rest of the dashboard is still available.'}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
