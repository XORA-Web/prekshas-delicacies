/* Preksha's Delicacies service worker: makes the site installable and quick to open.
   Pages/scripts: network first (always fresh when online). Images: cache first.
   Never touches the order backend (Google) or the admin page. */
const V = "pd-v1";
const CORE = ["./", "index.html", "account.html", "menu.js", "art.js", "api.js", "app.js", "img/logo.jpg", "img/icon-192.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("admin.html")) return;
  if (u.pathname.includes("/img/")) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, {ignoreSearch: true}).then(hit => hit || caches.match("index.html"))));
});
