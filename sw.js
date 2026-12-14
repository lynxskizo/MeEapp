const CACHE_NAME = 'mee-offline-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Install: Pre-cache all core app files immediately
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate: Clean up old caches and take control immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch: Cache-first for offline reliability, with network fallback & runtime caching
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Handle page navigation (opening the installed app offline)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then((cachedPage) => {
        return (
          cachedPage ||
          fetch(event.request)
            .then((networkRes) => {
              const copy = networkRes.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
              return networkRes;
            })
            .catch(() => caches.match('./'))
        );
      })
    );
    return;
  }

  // Handle all other assets (icons, fonts, scripts, styles)
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            (networkResponse.status === 200 || networkResponse.type === 'opaque')
          ) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Return empty 200 fallback for failed external font/CSS requests offline
          return new Response('', { status: 200, statusText: 'Offline Fallback' });
        });
    })
  );
});
