
const CACHE_NAME = "tokoku-v6";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./Styles.css",
  "./app.js",
  "./cashier.html",
  "./products.html",
  "./history.html",
  "./reports.html",
  "./restock.html",
  "./backup.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await Promise.all(
        FILES_TO_CACHE.map(async file => {
          try {
            await cache.add(file);
          } catch (error) {
            console.warn("Gagal cache:", file, error);
          }
        })
      );
    })
  );

  self.skipWaiting();
});

self.addEventListener("message", event => {
  if (event.data && event.data.action === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith("tokoku-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(request, {
        ignoreSearch: true
      });

      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (
          response.ok &&
          new URL(request.url).origin === self.location.origin
        ) {
          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache =>
            cache.put(request, copy)
          );
        }

        return response;

      } catch (error) {
        if (request.mode === "navigate") {
          const fallback = await caches.match("./index.html");

          if (fallback) return fallback;
        }

        return new Response(
          "Halaman tidak tersedia saat offline.",
          {
            status: 503,
            headers: {
              "Content-Type": "text/plain; charset=utf-8"
            }
          }
        );
      }
    })()
  );
});
