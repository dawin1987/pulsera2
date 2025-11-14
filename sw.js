const CACHE_NAME = 'pulsera-cache-v1';
const FILES_TO_CACHE = [
  '/',
  '/pulsera.html',
  '/manifest.json',
  '/styles.css' // si usas css separado
];

// install
self.addEventListener('install', evt => {
  evt.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE)));
  self.skipWaiting();
});

// activate
self.addEventListener('activate', evt => {
  evt.waitUntil(self.clients.claim());
});

// fetch
self.addEventListener('fetch', evt => {
  evt.respondWith(
    caches.match(evt.request).then(resp => {
      return resp || fetch(evt.request).then(fetchResp => {
        return caches.open(CACHE_NAME).then(cache => {
          // cache responses only for same-origin files
          try { if (evt.request.method === 'GET' && evt.request.url.startsWith(self.location.origin)) cache.put(evt.request, fetchResp.clone()); } catch(e){}
          return fetchResp;
        });
      }).catch(()=> caches.match('/pulsera.html'));
    })
  );
});
