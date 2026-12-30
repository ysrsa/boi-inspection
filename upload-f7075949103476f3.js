// BOI install page: keeps only this small page for a start without internet; the app itself always loads live.
// The MCS page is on the same address, so only BOI's own stores are ever removed here.
const C = 'boi-page-v2', FILES = ['./', 'index.html', 'manifest.json', 'upload-253e1f0b244dcfd7.png', 'upload-2969ecc17d752484.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('boi-page-') && x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))); });
