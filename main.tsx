import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

type ErrorBoundaryState = {
  hasError: boolean;
  message: string;
};

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : String(error),
    };
  }

  componentDidCatch(error: unknown) {
    console.error('RootErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, fontFamily: 'sans-serif', color: '#2D3142' }}>
          <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
            เกิดข้อผิดพลาดระหว่างเปิดแอป
          </h1>
          <pre
            style={{
              padding: 12,
              borderRadius: 12,
              background: '#FEF2F2',
              color: '#B91C1C',
              fontSize: 12,
              whiteSpace: 'pre-wrap',
            }}
          >
            {this.state.message}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

window.addEventListener('error', (event) => {
  console.error('Window error:', event.error || event.message);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

const rootEl = document.getElementById('root');

if (!rootEl) {
  document.body.innerHTML =
    '<pre style="padding:16px">ไม่พบ #root ใน index.html</pre>';
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <RootErrorBoundary>
        <App />
      </RootErrorBoundary>
    </React.StrictMode>
  );
}
