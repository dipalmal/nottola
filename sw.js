/* Il Gufo Perché — service worker
   Strategia: cache-first per i file del gioco, con aggiornamento in background
   quando si è online. Cambia VERSIONE ogni volta che pubblichi modifiche. */
var VERSION = "gufo-perche-v1.7.49";
var APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./css/info-button.css",
  "./js/content.js",
  "./js/content.it.js",
  "./js/content.it.5-7.js",
  "./js/content.it.8-10.js",
  "./js/content.it.media.js",
  "./js/content.it.famiglia.js",
  "./js/content.en.js",
  "./js/content.en.5-7.js",
  "./js/content.en.8-10.js",
  "./js/content.en.media.js",
  "./js/content.en.famiglia.js",
  "./js/app.js",
  "./js/progress-file.js",
  "./scheda.html",
  "./js/scheda.js",
  "./miti.html",
  "./js/content.it.miti.js",
  "./js/content.en.miti.js",
  "./js/miti.js",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./licenza.html",
  "./privacy.html",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== VERSION) return caches.delete(key);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* Pagine del gioco: prima la cache, poi la rete (e si aggiorna la cache).
     Solo la home: gli altri file aperti come pagina (es. privacy.html) seguono
     la regola dei file statici qui sotto. */
  if (req.mode === "navigate") {
    var appRoot = new URL("./", self.location.href).href;
    var appIndex = new URL("./index.html", self.location.href).href;
    var target = new URL(req.url);
    target.search = "";
    target.hash = "";
    if (target.href === appRoot || target.href === appIndex) {
      event.respondWith(
        caches.match("./index.html").then(function (cached) {
          var fresh = fetch(req).then(function (res) {
            if (res && res.ok) {
              var copy = res.clone();
              caches.open(VERSION).then(function (cache) { cache.put("./index.html", copy); });
            }
            return res;
          }).catch(function () { return cached; });
          return cached || fresh;
        })
      );
      return;
    }
  }

  /* File statici: cache-first con aggiornamento in background. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          var copy = res.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || fresh;
    })
  );
});
