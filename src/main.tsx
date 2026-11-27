import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './lib/auth';
import './styles.css';

function applySavedDisplayPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem('recovph_accessibility') || '{}');
    if (saved.textScale) document.documentElement.style.fontSize = saved.textScale === 100 ? '' : `${saved.textScale}%`;
    document.documentElement.dataset.contrast = saved.highContrast ? 'high' : 'normal';
    document.documentElement.dataset.reducedMotion = saved.reducedMotion ? 'true' : 'false';
    document.documentElement.dataset.simple = saved.simpleInterface ? 'true' : 'false';
  } catch { /* browser storage unavailable */ }
}

applySavedDisplayPreferences();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

createRoot(container).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
