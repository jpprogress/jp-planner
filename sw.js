const CACHE = 'jpplanner-v4';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './lib/xlsx.full.min.js', './lib/cpm.wasm',
  './icons/icon.svg', './privacy.html', './icons/icon-192.png', './icons/icon-512.png',
  './fonts/sarabun-400-thai.woff2', './fonts/sarabun-400-latin.woff2', './fonts/sarabun-700-thai.woff2', './fonts/sarabun-700-latin.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // never intercept Telegram / LINE
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
