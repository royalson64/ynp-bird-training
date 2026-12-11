const CACHE_NAME = 'ynp-bird-field-guide-v1';

const CORE_SHELL = [
  '/',
  '/old-school',
  '/new-school',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_SHELL) {
        try {
          const res = await fetch(url, { cache: 'no-cache' });
          if (res.ok && res.status === 200) {
            await cache.put(url, res);
          }
        } catch {
          // ignore offline install failures
        }
      }
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : Promise.resolve()))
      );
      await self.clients.claim();
    })()
  );
});

function fetchWithTimeout(request, timeoutMs) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Network timeout')), timeoutMs);
    fetch(request)
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

/**
 * Supports HTTP Range requests (e.g. iOS Safari <audio> MP3 playback in Airplane Mode)
 * from a full 200 OK cached audio response.
 */
async function serveCachedMedia(request, cachedRes) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) {
    return cachedRes;
  }

  const buf = await cachedRes.arrayBuffer();
  const total = buf.byteLength;
  const parts = rangeHeader.replace(/bytes=/, '').split('-');
  const start = parseInt(parts[0], 10) || 0;
  const end = parts[1] ? Math.min(parseInt(parts[1], 10), total - 1) : total - 1;

  if (start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }

  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedRes.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Length': String(slice.byteLength),
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const pathname = url.pathname;

  // 1. Bird photos, bird call MP3s, Next.js static bundles, and PWA icons -> Cache-First
  const isMedia = pathname.startsWith('/birds/') || pathname.startsWith('/sounds/');
  const isStaticAsset =
    pathname.startsWith('/_next/static/') ||
    pathname === '/manifest.webmanifest' ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.ico');

  if (isMedia || isStaticAsset) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(pathname, { ignoreSearch: true });
        if (cached) {
          return isMedia ? serveCachedMedia(request, cached) : cached;
        }

        // Fetch clean full copy (without Range header) so Cache Storage accepts 200 OK
        const cleanReq = isMedia ? new Request(pathname) : request;
        const netRes = await fetch(cleanReq);
        if (netRes.ok && netRes.status === 200) {
          await cache.put(pathname, netRes.clone());
          return isMedia ? serveCachedMedia(request, netRes) : netRes;
        }
        return netRes;
      })()
    );
    return;
  }

  // 2. HTML Document Navigations -> Fast Network-First (2.5s timeout for weak park fringe signal) + Offline Cache Fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const netRes = await fetchWithTimeout(request, 2500);
          if (netRes && netRes.ok && netRes.status === 200) {
            await cache.put(pathname, netRes.clone());
            return netRes;
          }
        } catch {
          // Offline or weak signal timeout — serve from local cache
        }

        const cachedPage =
          (await cache.match(pathname, { ignoreSearch: true })) ||
          (await cache.match('/old-school', { ignoreSearch: true })) ||
          (await cache.match('/', { ignoreSearch: true }));

        if (cachedPage) return cachedPage;
        return new Response('Offline — open Yellowstone Bird Guide once online to save pages.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      })()
    );
    return;
  }

  // 3. Next.js RSC client transitions (?_rsc=...) -> Fast Network with cache fallback
  const isRsc = request.headers.get('RSC') === '1' || url.searchParams.has('_rsc');
  if (isRsc) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const netRes = await fetchWithTimeout(request, 2200);
          if (netRes && netRes.ok && netRes.status === 200) {
            await cache.put(request, netRes.clone());
            return netRes;
          }
        } catch {
          const cachedRsc = await cache.match(request);
          if (cachedRsc) return cachedRsc;
          // Rejecting triggers Next.js App Router's built-in fallback to a standard navigate request,
          // which immediately loads our pre-cached HTML slide offline!
          return Response.error();
        }
        return Response.error();
      })()
    );
  }
});
