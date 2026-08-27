import { Component, type ErrorInfo, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { if (import.meta.env.DEV) console.error('Steward OS recovered from a rendering error', error.message, info.componentStack); }
  render() {
    if (this.state.failed) return <main className="grid min-h-screen place-items-center p-6"><section className="card max-w-lg p-8 text-center"><p className="eyebrow">Recovery mode</p><h1 className="mt-2 font-display text-3xl">Something did not load correctly.</h1><p className="mt-3 text-ink/60">Your records were not changed. Reload the app and try again.</p><button className="btn-primary mt-6" onClick={() => location.reload()}>Reload Steward OS</button></section></main>;
    return this.props.children;
  }
}
