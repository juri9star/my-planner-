const C = 'juri-1', F = ['index.html', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? 'index.html' : e.request;
  const net = fetch(e.request.mode === 'navigate' ? 'index.html' : e.request).then(async r => { if (r.ok) await (await caches.open(C)).put(k, r.clone()); return r; });
  e.respondWith(caches.match(k).then(r => { if (r) { net.catch(() => {}); return r; } return net; }));
  e.waitUntil(net.catch(() => {}));
});
