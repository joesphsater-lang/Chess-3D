// Offline cache for Chess 3D (build 23ae6a4057b1)
const CACHE = 'chess3d-23ae6a4057b1';
const FILES = ['./', 'index.html', 'cloud.js', 'online.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
// The figurines, the Wizard set and the maps are large, and not everybody's: each is fetched the first time it is wanted, and kept from
// then on (below). An update keeps them on as they are, or fetches the new one if it has changed; and never fails for want of them.
const SETS = ['figurines.js?v=1a7d8d8fea', 'wizard.js?v=238bd97a15', 'map-field.js?v=210419d1b8', 'map-island.js?v=0810a73b7a', 'map-forest.js?v=9af0ff67ad', 'map-village.js?v=4f7bb0b79f'];
const sets = c => Promise.all(SETS.map(f => caches.match(f).then(hit => hit ? c.put(f, hit)
  : caches.match(f.split('?')[0], { ignoreSearch: true }).then(old => old && c.add(new Request(f, { cache: 'reload' })))).catch(() => {})));
// (fetched past the browser's own cache, so a new version never stores a copy of the old one)
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))), sets(c)])).then(() => self.skipWaiting()));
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
