const cachePrefix = "fanzhahero-offline-";
const cacheName = `${cachePrefix}v8`;
const offlinePage = "/offline.html";
const offlineAssets = new Set([
  "/exception-screen.css",
  "/brand-light.webp",
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll([offlinePage, ...offlineAssets].map(
        (path) => new Request(path, { cache: "reload" }),
      ));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const { origin, pathname } = new URL(request.url);
  if (request.method !== "GET" || origin !== self.location.origin) return;

  if (request.mode !== "navigate") {
    if (offlineAssets.has(pathname)) {
      event.respondWith(
        caches.match(pathname, { cacheName }).then((asset) => asset ?? fetch(request)),
      );
    }
    return;
  }

  event.respondWith(
    fetch(request).catch(async () => {
      const page = await caches.match(offlinePage, { cacheName });
      return page ?? new Response("当前无法连接网络，请稍后重试。", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }),
  );
});
