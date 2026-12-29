/* Preksha's Delicacies service worker: makes the site installable and quick to open.
   Pages/scripts/fonts: shown from the phone at once, then updated in the background for next time.
   Images: cache first. Never touches the order backend (Google) or the admin page.
   Bump V on every release so everyone gets the new files together. */
const V = "pd-v11";
const CORE = ["./", "index.html", "account.html", "menu.js", "art.js", "api.js", "app.js", "img/logo.jpg", "img/icon-192.png", "manifest.json"];
const FONTS = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const font = FONTS.includes(u.origin);
  if (!font && (u.origin !== location.origin || u.pathname.endsWith("admin.html") || u.pathname.endsWith("sw.js"))) return;
  const key = font ? r.url : u.origin + u.pathname;               // ?track=… and ?signup=1 share one saved page
  const fromNet = () => fetch(font || r.mode === "navigate" ? r : new Request(r, {cache: "no-cache"})).then(res => {
    if (res.ok || (font && res.type === "opaque")) { const cp = res.clone(); return caches.open(V).then(c => c.put(key, cp)).catch(() => {}).then(() => res); }
    return res;
  });
  e.respondWith(caches.open(V).then(c => c.match(key)).then(hit => {
    if (!hit) return fromNet().catch(() => { if (r.mode === "navigate") return caches.match("index.html"); throw new Error("offline"); });
    if (!u.pathname.includes("/img/") && u.origin !== FONTS[1]) e.waitUntil(fromNet().catch(() => {}));
    return hit;
  }));
});
