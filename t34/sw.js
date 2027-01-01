// плеер открывается и без интернета; песни «Мьюзички» при этом нужны из сети
const C = 't34-1798838399', F = ['./', 'ui.js', 'bridge.js', 'mm.js', 'style.css', 'znachok-192.png', 'znachok-512.png', 'manifest.webmanifest'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('t34-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(u.pathname, k)); } return r; }).catch(() => caches.match(u.pathname))); });
