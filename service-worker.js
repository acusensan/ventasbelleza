
/* Ventas Belleza PWA service worker
   Increment CACHE_NAME whenever you publish a new application release. */

const CACHE_NAME = 'ventas-belleza-shell-v675';
const CACHE_PREFIX = 'ventas-belleza-shell-';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './holiday-celebrations.js',
  './pwa-update-ui.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    await Promise.all(APP_SHELL.map(async path => {
      const url = new URL(path, self.registration.scope);
      const response = await fetch(url, { cache: 'reload' });

      if (!response.ok) {
        throw new Error(`No se pudo guardar ${path}: ${response.status}`);
      }

      await cache.put(url.href, response);
    })());
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key =>
            key.startsWith(CACHE_PREFIX) &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // Network first, cached response as offline fallback.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    const cacheKey =
      request.mode === 'navigate'
        ? './index.html'
        : request;

    try {
      const response = await fetch(request, {
        cache: 'no-store'
      });

      if (response && response.ok) {
        await cache.put(cacheKey, response.clone());
      }

      return response;

    } catch (error) {
      const cached = await cache.match(cacheKey);

      if (cached) return cached;

      if (request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');

        if (fallback) return fallback;
      }

      throw error;
    }
  })());
});
