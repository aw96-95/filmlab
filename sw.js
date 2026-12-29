// Newest version when online, last saved version when offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(self.location.origin)) e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); e.waitUntil(caches.open('filmlab').then(c => c.put(e.request, copy))); return r; }).catch(() => caches.match(e.request))); });
