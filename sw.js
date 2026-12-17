// Keeps a copy of the app on the device so it works without signal.
// Change the version whenever any file changes.
const CACHE = "resurface-1.6.5";
const FILES = ["./", "index.html", "manifest.webmanifest", "clownfish.jpg", "turtle-s.jpg", "coral-s.jpg", "sharks-s.jpg", "reef-s.jpg", "tang-s.jpg", "branches-s.jpg", "butterflyfish-s.jpg", "anemone-s.jpg", "hanging-s.jpg", "pillars-s.jpg", "busyreef-s.jpg", "figtree.woff2", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("resurface-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Page: newest when online, saved copy when not, or when the server has a problem. Everything else: saved copy first.
// Only the page itself is saved as the page, not a picture from this site that someone opened on its own.
const home = r => ["./", "index.html"].some(f => new URL(f, location.href).pathname === new URL(r.url).pathname);
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { if (r.ok && home(e.request)) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put("index.html", c))); } return r.status < 500 ? r : caches.match("index.html").then(s => s || r); }).catch(() => caches.match("index.html")));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return n; })));
});
