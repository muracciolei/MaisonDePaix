/* MaisonLingo service worker: la app completa queda disponible offline. */
const VERSION = 'v1.0.0';
const CACHE = `maisonlingo-${VERSION}`;
const SCOPE = self.registration.scope;
const url = (path) => new URL(path, SCOPE).toString();

const SHELL = [
  url('./'),
  url('./index.html'),
  url('./styles.css'),
  url('./js/app.js'),
  url('./js/content.js'),
  url('./js/db.js'),
  url('./js/media.js'),
  url('./manifest.webmanifest'),
  url('./icons/favicon.svg'),
  url('./icons/icon-192.png'),
  url('./icons/icon-512.png'),
  url('./icons/icon-maskable-192.png'),
  url('./icons/icon-maskable-512.png'),
  url('./icons/apple-touch-icon.png'),
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const requestURL = new URL(request.url);
  if (requestURL.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(url('./index.html'), copy));
        return response;
      }).catch(() => caches.match(url('./index.html')).then((r) => r || Response.error()))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
