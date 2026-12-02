// Service worker: deja la app funcionando sin internet.
// Los archivos de la app se guardan al abrirla y se actualizan solos en segundo plano.
const CACHE = 'cultivapp-v4';
const SHELL = ['./', 'index.html', 'styles.css', 'config.js', 'store.js', 'app.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/atkinson-400.woff2', 'fonts/atkinson-700.woff2', 'fonts/bricolage.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'cultivapp-pdf').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // la nube nunca se cachea aquí
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await caches.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.status === 200) cache.put(req, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
  }));
});
