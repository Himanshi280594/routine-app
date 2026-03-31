// Install event: cache files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("routine-cache").then(cache => {
      return cache.addAll([
        "index.html",
        "script.js",
        "manifest.json",
        "icon.png"
      ]);
    })
  );
});

// Fetch event: serve cached files if available
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
