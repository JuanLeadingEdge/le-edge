/* LE Parts receiver wrapper service worker (WO-074, rev 2): pass-through only, so phones and Chrome / Edge offer "Install app".
   It caches nothing and never touches the saved link (that stays in this device's localStorage). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
