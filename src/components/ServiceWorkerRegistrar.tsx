'use client';

import React, { useEffect, useState } from 'react';

export default function ServiceWorkerRegistrar() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // ignore SW registration errors in unsupported contexts
      });
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="fixed bottom-3 left-3 z-50 pointer-events-none">
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/90 border border-emerald-400/40 text-[11px] font-bold uppercase tracking-wider text-emerald-200 shadow-lg backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span>Offline Field Mode</span>
      </div>
    </div>
  );
}
