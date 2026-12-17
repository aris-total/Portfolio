/* Saish Sharma — offline shell + asset cache.
   Vimeo iframes are never cached. Bump CACHE when you ship a big change. */
const CACHE = "saish-v12-1";
const scope = self.registration.scope;
const u = (p) => new URL(p, scope).href;
const INDEX = u("index.html");
const CORE = [
  INDEX,
  u("public/fonts/anybody-100-900.woff2"),
  u("public/fonts/inter-300-700.woff2"),
  u("public/fonts/jetbrains-mono-100-800.woff2"),
  u("public/fonts/courier-prime-400.woff2"),
  u("public/fonts/courier-prime-700.woff2"),
  u("public/fonts/silkscreen-400.woff2"),
  u("public/fonts/silkscreen-700.woff2"),
  u("public/vendor/vimeo-player.js"),
  u("public/art/name.avif"),
  u("public/art/name.webp"),
  u("public/art/mouth.webp"),
  u("public/art/starring.webp"),
  u("public/art/lily.webp"),
  u("public/art/sk5.webp"),
  u("public/art/pin.webp"),
  u("public/art/dice.webp"),
  u("public/art/petal8.webp"),
  u("public/art/king.webp"),
  u("public/posters/SS-VW-01.avif"), u("public/posters/SS-VW-01.webp"),
  u("public/posters/SS-VT-02.avif"), u("public/posters/SS-VT-02.webp"),
  u("public/posters/SS-VW-05.avif"), u("public/posters/SS-VW-05.webp"),
  u("public/posters/SS-VT-04.avif"), u("public/posters/SS-VT-04.webp"),
  u("public/posters/SS-VW-03.avif"), u("public/posters/SS-VW-03.webp"),
  u("public/posters/SS-VP-06.avif"), u("public/posters/SS-VP-06.webp"),
  u("public/favicon.svg"),
  u("site.webmanifest")
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.allSettled(CORE.map((url) => cache.add(new Request(url, { cache: "reload" }))))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // Vimeo, Instagram, etc.
  if (url.pathname.endsWith("/sw.js")) return;        // always network

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(INDEX, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(INDEX).then((r) => r || caches.match(scope)))
    );
    return;
  }

  const isAsset = url.pathname.indexOf("/public/") !== -1;
  const isManifest = url.pathname.endsWith("site.webmanifest");
  if (!isAsset && !isManifest) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
