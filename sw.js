// Service Worker: macht das Fahrschulportal als App installierbar und zeigt Benachrichtigungen an.
// Es wird nichts zwischengespeichert, damit immer die aktuelle Version und die aktuellen Daten geladen werden.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.titel || "Fahrschulportal", {
    body: d.text || "",
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: d.chat || "fahrschulportal",
    data: { chat: d.chat || "" },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const chat = (e.notification.data && e.notification.data.chat) || "";
  e.waitUntil((async () => {
    const liste = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of liste) {
      if ("focus" in c) { await c.focus(); c.postMessage({ chat }); return; }
    }
    await self.clients.openWindow("./index.html?chat=1");
  })());
});
