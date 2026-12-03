// Application hors ligne : toutes les ressources sont mises en cache à l'installation.
const CACHE = "constat-dses-b4a3f7dbb4";
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "lib/jspdf.umd.min.js", "icons/icone-192.png", "icons/icone-512.png", "icons/icone-masque-512.png", "fonts/anton-latin-400-normal.woff2", "fonts/exo-latin-500-normal.woff2", "fonts/exo-latin-600-normal.woff2", "fonts/exo-latin-700-normal.woff2", "fonts/raleway-latin-400-normal.woff2", "fonts/raleway-latin-500-normal.woff2", "fonts/raleway-latin-600-normal.woff2", "fonts/raleway-latin-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin || r.url.endsWith("donnees.enc")) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r).then(rep => { if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then(k => k.put(r, copie)); } return rep; }).catch(() => r.mode === "navigate" ? caches.match("index.html") : Response.error())));
});
