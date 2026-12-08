'use strict';
const CACHE = 'neon-velocity-shell-v2';
const LEGACY_CACHES = new Set(['hotel-on-tv-shell-v1']);
const CORE = ['./', './index.html', './game.bundle', './manifest.webmanifest', './favicon.svg', './apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key =>
      (key.startsWith('neon-velocity-') && key !== CACHE) || LEGACY_CACHES.has(key)
    ).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const live = await fetch(request);
        if (live && live.ok) {
          const cache = await caches.open(CACHE);
          cache.put('./index.html', live.clone()).catch(() => {});
        }
        return live;
      } catch (_) {
        return (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const live = await fetch(request);
      if (live && live.ok && live.type === 'basic') {
        const cache = await caches.open(CACHE);
        cache.put(request, live.clone()).catch(() => {});
      }
      return live;
    } catch (_) {
      return Response.error();
    }
  })());
});