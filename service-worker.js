self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => clients.claim());
self.addEventListener('fetch', e => {
  // Basic fetch fallback — serve network response, no fancy caching needed
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
