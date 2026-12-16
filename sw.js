/* Training System Pro service worker.
   HTML is never served from cache while the device is online: every navigation
   goes to the network with no-store, and a copy is kept only as an offline
   fallback. A new build therefore arrives on the next launch, no clearing. */
const CACHE = 'training-pro-v3';
const SHELL = ['./config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png', './icons/favicon-32.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(()=>{}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isDoc = req.mode === 'navigate' || /\/index\.html$/.test(url.pathname) || url.pathname.endsWith('/training-pro/');
  if (isDoc) {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(()=>{});
        return res;
      }).catch(() => caches.match('./index.html', { ignoreSearch: true })
        .then(hit => hit || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })))
    );
    return;
  }
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{});
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || Response.error()))
  );
});

/* ---- coach-note push: neutral text only, someone may be looking at the lock screen ---- */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) {}
  const title = d.title || 'Training System';
  const body = d.body || 'New note from your coach';
  e.waitUntil((async () => {
    // keep a receipt so the app can prove a push actually reached this device
    try {
      const c = await caches.open('tp-push');
      await c.put('./__push', new Response(JSON.stringify({ at: Date.now(), body })));
    } catch (_) {}
  })());
  e.waitUntil(self.registration.showNotification(title, {
    body, icon: './icons/icon-192.png', badge: './icons/favicon-32.png',
    tag: 'coach-note', renotify: true, data: { url: './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./');
  })());
});
