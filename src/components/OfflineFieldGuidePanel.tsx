'use client';

import React, { useEffect, useState } from 'react';
import { BIRDS } from '@/data/birds';
import photoGalleryData from '@/data/photo-gallery.json';

const CACHE_NAME = 'ynp-bird-field-guide-v1';
const OFFLINE_META_KEY = 'ynp-offline-pack-saved-v1';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const PHOTO_GALLERY = photoGalleryData as Record<string, { photos: string[] }>;

function extractNextStaticAssets(html: string): string[] {
  const urls = new Set<string>();
  const regex = /(?:src|href)=["'](\/_next\/static\/[^"'?#]+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    if (match[1]) urls.add(match[1]);
  }
  return [...urls];
}

export default function OfflineFieldGuidePanel() {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'ready' | 'error'>('idle');
  const [progressCount, setProgressCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [isOffline, setIsOffline] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    setIsOffline(!navigator.onLine);
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent || '';
    setIsIos(/iPad|iPhone|iPod/.test(ua));

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    // Check whether offline pack was previously cached
    (async () => {
      try {
        const savedFlag = window.localStorage.getItem(OFFLINE_META_KEY);
        if (savedFlag && 'caches' in window) {
          const cache = await caches.open(CACHE_NAME);
          const keys = await cache.keys();
          if (keys.length >= 300) {
            setStatus('ready');
          }
        }
      } catch {
        // ignore
      }
    })();

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  const downloadOfflinePack = async () => {
    if (!('caches' in window)) {
      setStatus('error');
      return;
    }

    setStatus('downloading');
    setProgressCount(0);

    try {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.register('/sw.js').catch(() => {});
      }

      const cache = await caches.open(CACHE_NAME);

      // 1. Fetch representative entry pages first & extract every Next.js JS/CSS chunk
      const seedRoutes = ['/', '/old-school', '/new-school', `/old-school/${BIRDS[0].id}`];
      const discoveredStatic = new Set<string>([
        '/manifest.webmanifest',
        '/icon-192.png',
        '/icon-512.png',
        '/apple-touch-icon.png',
      ]);

      for (const route of seedRoutes) {
        const res = await fetch(route, { cache: 'no-cache' });
        if (res.ok && res.status === 200) {
          const clone = res.clone();
          const html = await res.text();
          await cache.put(route, clone);
          for (const asset of extractNextStaticAssets(html)) {
            discoveredStatic.add(asset);
          }
        }
      }

      // 2. Build full manifest of remaining routes, 255 bird photos, and 85 bird call MP3s
      const allUrls = new Set<string>([...discoveredStatic]);
      for (const bird of BIRDS) {
        allUrls.add(`/old-school/${bird.id}`);
        const gallery = PHOTO_GALLERY[bird.id]?.photos ?? [
          `/birds/${bird.id}.jpg`,
          `/birds/${bird.id}-2.jpg`,
          `/birds/${bird.id}-3.jpg`,
        ];
        for (const p of gallery) allUrls.add(p);
        allUrls.add(`/sounds/${bird.id}.mp3`);
      }

      const queue = [...allUrls];
      setTotalCount(queue.length);

      let completed = 0;
      let cursor = 0;
      const concurrency = 6;

      const workers = Array.from({ length: concurrency }, async () => {
        while (cursor < queue.length) {
          const url = queue[cursor++];
          try {
            const existing = await cache.match(url, { ignoreSearch: true });
            if (!existing) {
              const res = await fetch(url);
              if (res.ok && res.status === 200) {
                await cache.put(url, res);
              }
            }
          } catch {
            // keep going on individual asset retry
          }
          completed++;
          if (completed % 6 === 0 || completed === queue.length) {
            setProgressCount(completed);
          }
        }
      });

      await Promise.all(workers);

      window.localStorage.setItem(OFFLINE_META_KEY, String(Date.now()));
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  };

  const handleInstallClick = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
    } else {
      setShowInstallHelp((prev) => !prev);
    }
  };

  const pct = totalCount > 0 ? Math.min(100, Math.round((progressCount / totalCount) * 100)) : 0;

  return (
    <div className="genesis-subpanel p-3.5 sm:p-4 space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
            {status === 'ready' ? (
              <span className="text-emerald-300">
                ✓ Saved Offline · All 85 Slides, 255 Photos &amp; 85 Bird Calls Ready
              </span>
            ) : (
              <span className="theme-highlight">
                Backcountry Offline Field Guide (No Cell Service Required)
              </span>
            )}
          </div>
          <p className="text-[11px] theme-secondary genesis-body-font">
            {status === 'ready'
              ? isOffline
                ? 'Currently offline — running directly from your phone’s saved field guide cache.'
                : 'Works out of cell service across Hayden Valley, Madison, Firehole & Old Faithful.'
              : 'Save all 85 species plates, 3-photo carousels, and bird calls (~40 MB) to your phone before entering the park.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {status !== 'downloading' && (
            <button
              type="button"
              disabled={isOffline}
              onClick={downloadOfflinePack}
              className={`genesis-btn px-3.5 py-2 text-[11px] font-black uppercase tracking-wider cursor-pointer transition ${
                status === 'ready' ? 'app-btn-idle' : 'app-btn-active'
              } ${isOffline ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {status === 'ready' ? '↻ Refresh Offline Copy' : '↓ Save Full Guide Offline'}
            </button>
          )}

          {!isStandalone && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="genesis-btn app-btn-idle px-3 py-2 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition"
            >
              + Add to Phone
            </button>
          )}
        </div>
      </div>

      {status === 'downloading' && (
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider theme-accent">
            <span>Saving slides, 3-photo galleries &amp; calls to device...</span>
            <span>
              {progressCount} / {totalCount || '...'} ({pct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-black/50 overflow-hidden border border-white/10">
            <div
              className="h-full bg-emerald-400 transition-all duration-150"
              style={{ width: `${Math.max(4, pct)}%` }}
            />
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="text-[11px] text-rose-300 genesis-body-font">
          Offline cache paused — check Wi-Fi/signal and tap &ldquo;Save Full Guide Offline&rdquo;
          again.
        </div>
      )}

      {showInstallHelp && !isStandalone && (
        <div className="pt-2 border-t app-divider text-[11px] text-slate-200 genesis-body-font">
          {isIos ? (
            <span>
              <strong>iPhone / iPad Safari:</strong> Tap the browser <strong>Share</strong> icon (□↑)
              and choose <strong>Add to Home Screen</strong> for instant full-screen access out on
              the snow trail.
            </span>
          ) : (
            <span>
              <strong>Android / Chrome:</strong> Open the browser menu (⋮) and tap{' '}
              <strong>Add to Home screen</strong> or <strong>Install app</strong> for full-screen
              offline access.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
