import React, { useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { pageRoutes } from './react/pages.jsx';
import './style.css';

function normalizePath(pathname) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  return pageRoutes[cleanPath] ? cleanPath : '/';
}

function useCraveRushBehavior(pageKey) {
  useEffect(() => {
    const pageHasLoader = Boolean(document.getElementById('loader'));
    document.documentElement.classList.toggle('is-loading', pageHasLoader);
    const script = document.createElement('script');
    script.src = '/legacy/app.js';
    script.dataset.craverushBehavior = 'true';
    script.onload = () => document.dispatchEvent(new Event('DOMContentLoaded'));
    script.onerror = () => document.documentElement.classList.remove('is-loading');
    document.body.appendChild(script);

    return () => script.remove();
  }, [pageKey]);
}

function App() {
  const pageKey = normalizePath(window.location.pathname);
  const Page = useMemo(() => pageRoutes[pageKey], [pageKey]);
  useCraveRushBehavior(pageKey);

  return (
    <div className="craverush-react-app" data-page={pageKey}>
      <Page />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
