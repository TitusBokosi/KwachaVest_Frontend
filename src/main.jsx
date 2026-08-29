import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.jsx';
import Providers from './app/providers.jsx';
import ErrorBoundary from '@/components/common/ErrorBoundary.jsx';

import './styles/globals.css';
import './index.css';
import { ThemeProvider } from './components/theme-provider.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <ErrorBoundary>
        <Providers>
          <App />
        </Providers>
      </ErrorBoundary>
    </ThemeProvider>
  </React.StrictMode>,
);
