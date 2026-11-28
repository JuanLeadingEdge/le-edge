/* LE Production (PM tablet) wrapper service worker (WO-064 #5): pass-through only, so Android offers "Install app".
   It caches nothing and never touches the tablet link (that stays in this tablet's localStorage). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
