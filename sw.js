/* Atlas Visual — service worker
   - Página, css y js: primero la red (siempre la última versión); sin conexión, la copia guardada.
   - Mapas, miniaturas y fuentes: primero la copia guardada (no cambian).
   No hace falta tocar este archivo al agregar mapas. */
var SHELL = "atlas-shell-v1";
var IMAGES = "atlas-mapas-v1";
var FONTS = "atlas-fuentes-v1";
var KEEP = [SHELL, IMAGES, FONTS];

var SHELL_URLS = [
  "/",
  "/assets/css/app.css",
  "/assets/js/data.js",
  "/assets/js/app.js",
  "/quiz/storage.js",
  "/quiz/quiz.js",
  "/quiz/questoes.json",
  "/manifest.webmanifest",
  "/assets/icons/icon-192.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(SHELL).then(function (c) {
      return c.addAll(SHELL_URLS.map(function (u) { return new Request(u, { cache: "reload" }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        if (n.indexOf("atlas-") === 0 && KEEP.indexOf(n) < 0) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function save(cacheName, key, res) {
  var copy = res.clone();
  return caches.open(cacheName).then(function (c) { return c.put(key, copy); }).catch(function () {});
}

function networkFirst(e, key) {
  return fetch(key, { cache: "no-cache" }).then(function (res) {
    if (res.ok && !res.redirected) e.waitUntil(save(SHELL, key, res));
    return res;
  }).catch(function () {
    return caches.match(key).then(function (hit) { return hit || Response.error(); });
  });
}

function cacheFirst(e, cacheName) {
  return caches.match(e.request).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      if (res.status === 200) e.waitUntil(save(cacheName, e.request, res));
      return res;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(cacheFirst(e, FONTS));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    // Solo la biblioteca; /embed y otras páginas van directo a la red.
    if (url.pathname === "/" || url.pathname === "/index.html") e.respondWith(networkFirst(e, "/"));
    return;
  }
  if (url.pathname.indexOf("/assets/mapas/") === 0) { e.respondWith(cacheFirst(e, IMAGES)); return; }
  if (SHELL_URLS.indexOf(url.pathname) >= 0) e.respondWith(networkFirst(e, url.pathname));
});
