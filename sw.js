// Offline cache for Chess 3D (build cd072d6a91f8)
const CACHE = 'chess3d-cd072d6a91f8';
const FILES = ['./', 'index.html', 'cloud.js', 'online.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
// (fetched past the browser's own cache, so a new version never stores a copy of the old one)
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
