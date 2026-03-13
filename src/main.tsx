import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppRouter } from './app/router/AppRouter';
import { AppProviders } from './app/providers/AppProviders';
import './design-system/styles/variables.css';
import './style.css';

const rootElement = document.querySelector<HTMLDivElement>('#app');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);

  root.render(
    <React.StrictMode>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </React.StrictMode>,
  );
}

