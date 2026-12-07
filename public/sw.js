/* ContactGo service worker.
 * Deliberadamente no intercepta ni almacena solicitudes: checkout, sesiones,
 * inventario y AZUL siempre se resuelven desde la red y nunca desde caché.
 */
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})
