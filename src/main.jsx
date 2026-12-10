import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

/**
 * React entry point for CraveRush.
 * The original pages are hosted unchanged in a same-origin frame so the
 * existing CSS, inline handlers, localStorage state, and Promise exercises
 * continue to behave exactly as they did in the supplied project.
 */
function App() {
  return (
    <main className="app-shell" aria-label="CraveRush food delivery website">
      <iframe
        className="site-frame"
        title="CraveRush website"
        src="/legacy/index.html"
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);
