import React from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';

import { CONTACT_EMAIL } from './siteConfig';
// React.Component is not picked up by TS without strict - use interface trick
type EBProps = { children: React.ReactNode };
type EBState = { hasError: boolean };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ReactComponent = React.Component as any;

class ErrorBoundary extends ReactComponent {
  state: EBState = { hasError: false };

  static getDerivedStateFromError(): EBState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary]', error, info);
  }

  render(): React.ReactNode {
    const s = this.state as EBState;
    const p = this.props as EBProps;

    if (s.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif', padding: '2rem', textAlign: 'center', background: '#f9fff0' }}>
          <img src="/logo.png" alt="Lotus Agro" style={{ height: '6rem', marginBottom: '1.5rem' }} />
          <h1 style={{ fontSize: '1.5rem', color: '#0B5D3A', marginBottom: '0.5rem' }}>Something went wrong</h1>
          <p style={{ color: '#555', marginBottom: '1.5rem', maxWidth: '400px' }}>
            We're sorry — an unexpected error occurred. Please refresh or contact us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#0B5D3A' }}>{CONTACT_EMAIL}</a>.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{ padding: '0.75rem 2rem', borderRadius: '9999px', background: '#0B5D3A', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600 }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return p.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
