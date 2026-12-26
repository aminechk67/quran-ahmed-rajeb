/* Garde l’interface et les pages lues pour une utilisation sans connexion. */
const V = 'c4cebb1680', SHELL = 'app-' + V, PAGES = 'pages-v1';
const FILES = ['./', 'style.css', 'data.js', 'audio-data.js', 'text.js', 'trad.js', 'web.js', 'app.js', 'qalun.ttf', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('app-') && n !== SHELL).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/pages/')) { e.respondWith(caches.open(PAGES).then(async c => { const h = await c.match(u.href); if (h) return h; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(u.href, r.clone())); return r; })); return; }
  e.respondWith(caches.open(SHELL).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
