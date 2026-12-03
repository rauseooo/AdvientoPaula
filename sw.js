//solo recibe el aviso, no guarda nada en cache para no cambiar como carga la pagina
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  e.waitUntil(self.registration.showNotification("Tu calendario de Adviento 🎄", {
    body: "Hola Paula, es Gabriel, recuerda que no has abierto tu regalo de hoy 🎁",
    icon: "icono-192.png",
    tag: "adviento-hoy"
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(abiertas =>
    abiertas.length ? abiertas[0].focus() : self.clients.openWindow("./index.html")));
});
