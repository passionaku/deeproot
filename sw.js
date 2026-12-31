/* DeepRoot service worker: app shell offline, panggilan AI selalu network. */
const CACHE = "deeproot-shell-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Panggilan AI dan semua non-GET: selalu network, tidak pernah di-cache.
  if (event.request.method !== "GET" || url.pathname.includes("/api/")) return;
  if (event.request.mode === "navigate") {
    // Network-first untuk navigasi, jatuh ke app shell cache saat offline.
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }
  if (url.origin === self.location.origin) {
    // Aset statis se-origin: cache-first, lalu network + simpan.
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((hit) =>
        hit || fetch(event.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(event.request, copy));
          }
          return res;
        })
      )
    );
  }
});
