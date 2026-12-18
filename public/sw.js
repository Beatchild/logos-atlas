const SHELL_CACHE = "logos-atlas-offline-v12";
const BIBLE_CACHE = "logos-bible-offline-v12";
const CORE_SHELL = [
  "/",
  "/simple",
  "/reading",
  "/debates",
  "/artifacts",
  "/studio",
  "/manifest.webmanifest",
  "/bible/ka/_index.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(CORE_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== BIBLE_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for immutable Bible shards, OpenBible cross-refs, plates, and audio
  if (
    url.pathname.startsWith("/bible/") ||
    url.pathname.startsWith("/openbible/") ||
    url.pathname.startsWith("/plates/") ||
    url.pathname.startsWith("/audio/")
  ) {
    const targetCache = url.pathname.startsWith("/bible/") ? BIBLE_CACHE : SHELL_CACHE;
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(targetCache).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first with offline cache fallback for pages & bundles
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || caches.match("/")))
  );
});
