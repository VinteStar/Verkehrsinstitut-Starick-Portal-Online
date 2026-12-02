// Minimaler Service Worker: macht das Fahrschulportal als App installierbar.
// Es wird nichts zwischengespeichert, damit immer die aktuelle Version und die aktuellen Daten geladen werden.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
