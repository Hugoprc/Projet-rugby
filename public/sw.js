const CACHE_NAME = "xv-fantasy-v1";

// Installation du Service Worker
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

// Activation et prise de contrôle immédiate
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Stratégie Network-First avec repli cache (requis par PWABuilder)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, clone);
        });
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
