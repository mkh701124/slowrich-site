/* Slow Rich Notes service worker — conservative rules.
 *
 * - GET only: POST / form submissions always pass straight through.
 * - HTML and /dividends/data/*.json: network-first, so pages and
 *   closing prices are never stale; cache is only an offline fallback.
 * - Images / CSS / JS / fonts: stale-while-revalidate.
 * - PDFs: never cached (the picture-book PDFs are ~15 MB each).
 * - Cross-origin requests (GA, Google Fonts): never intercepted.
 * - No skipWaiting / clients.claim: the first visit is always untouched;
 *   the worker takes over from the second navigation.
 */
const CACHE = 'slowrich-v1';

self.addEventListener('install', () => {
  // Activate on next navigation; do not take over the current page.
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.pdf')) return;

  // Freshness-critical: pages and dividend data always try the network first.
  const networkFirst =
    req.destination === 'document' || url.pathname.startsWith('/dividends/data/');

  if (networkFirst) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Static assets: serve the cache immediately, refresh it in the background.
  if (['image', 'style', 'script', 'font'].includes(req.destination)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res.ok && res.type === 'basic') {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => undefined);
        return cached || network;
      })
    );
  }
});
