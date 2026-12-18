/* Sardomon: il gioco resta sul telefono e parte anche senza rete */
const VERSIONE = "sardomon-v66";
const FILE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("sardomon-") && n !== VERSIONE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
/* prima la rete (cosi' gli aggiornamenti arrivano), se manca la rete la copia salvata */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSIONE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
