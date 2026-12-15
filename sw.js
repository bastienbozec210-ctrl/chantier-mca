// Garde une copie des pages pour un usage hors ligne sur chantier.
// Réseau d'abord (toujours la dernière version), copie locale si pas de réseau.
const C = "mca-v42";
const FILES = ["./", "index.html", "reservations.html", "camions.html", "nacelles.html", "levage.html", "pic.html", "data.json", "nav.css", "logo.svg", "manifest.webmanifest", "icon-192.png", "icon-512.png", "vendor/three.min.js", "vendor/pdf.min.js", "vendor/pdf.worker.min.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("mca-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok || r.type === "opaque") { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
