// Сначала берём свежее из сети, без интернета показываем сохранённое. Следить тут нечем и не за кем
var КЭШ = "zapikai-1";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(function (r) {
    if (r.ok) { var к = r.clone(); caches.open(КЭШ).then(function (c) { c.put(e.request, к); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || Response.error(); }); }));
});
