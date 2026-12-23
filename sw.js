// Offline cache for Chess 3D (build c6996fa8a8d9)
const CACHE = 'chess3d-c6996fa8a8d9';
const FILES = ['./', 'index.html', 'cloud.js', 'online.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
// The Wizard set is large, and not everybody's: it is fetched the first time it is wanted, and kept from then on
// (below). An update keeps it on as it is, or fetches the new one if it has changed; and never fails for want of it.
const WIZARD = 'wizard.js?v=238bd97a15';
const wizard = c => caches.match(WIZARD).then(hit => hit ? c.put(WIZARD, hit)
  : caches.match('wizard.js', { ignoreSearch: true }).then(old => old && c.add(new Request(WIZARD, { cache: 'reload' })))).catch(() => {});
// (fetched past the browser's own cache, so a new version never stores a copy of the old one)
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))), wizard(c)])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('chess3d-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  // (Stockfish's source, a download, is left to the browser: source/)
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.includes('/source/')) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error())
  );
});
