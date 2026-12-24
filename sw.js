// network first (bypassing stale HTTP cache), saved copy when offline
const CACHE_NAME = 'aechord-v31';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-store' })
      .then((r) => {
        if (r && r.ok) {
          const c = r.clone();
          caches.open(CACHE_NAME).then((x) => x.put(e.request, c));
        }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
