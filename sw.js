/* Service worker: kerangka aplikasi di-cache agar cepat dibuka dan tetap tampil saat koneksi buruk. Panggilan API tidak pernah di-cache. */
const V = 'portal-f20f9249', INTI = ['./', 'index.html', 'style.css?v=f20f9249', 'app.js?v=f20f9249', 'config.js', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(INTI)).then(() => self.skipWaiting()).catch(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), lokal = u.origin === self.location.origin, bolehLuar = /(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(u.hostname);
  if (!lokal && !bolehLuar) return;
  if (r.mode === 'navigate') { e.respondWith(caches.open(V).then(c => c.match('index.html').then(h => { const f = fetch(r).then(x => { if (x && x.ok) c.put('index.html', x.clone()); return x; }).catch(() => h); return h || f; }))); return; }
  e.respondWith(caches.open(V).then(c => c.match(r).then(h => { const f = fetch(r).then(x => { if (x && (x.ok || x.type === 'opaque')) c.put(r, x.clone()); return x; }).catch(() => h); return h || f; })));
});
