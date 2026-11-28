// Removes the old Voice Studio service worker and its caches from devices that had it.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((k) => Promise.all(k.map((x) => caches.delete(x))))
      .then(() => self.registration.unregister())
  );
});
