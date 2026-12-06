/* Installable app (PWA): service worker + "Get the app" card for logged-in customers. */
(function () {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
  if (standalone()) document.documentElement.classList.add("is-app");
  let deferred = null, els = [];
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; refresh(); });
  addEventListener("appinstalled", () => { deferred = null; refresh(); });
  const hidden = () => (pd.get("pd_inst_hide", 0) || 0) > Date.now();
  function draw(el) {
    if (standalone() || hidden() || (!deferred && !ios)) { el.classList.remove("on"); el.innerHTML = ""; return; }
    el.innerHTML = `<img src="img/icon-192.png" alt=""><div><b>Get the Preksha's app</b>${deferred ? "Open it from your home screen, order in a few taps." : "Tap <b style=\"display:inline\">Share</b> ⬆️ then <b style=\"display:inline\">Add to Home Screen</b>."}</div>${deferred ? '<button data-inst-go>Install</button>' : ""}<button class="ix" data-inst-x aria-label="Not now">✕</button>`;
    el.classList.add("on");
  }
  function refresh() { els = els.filter(e => e.isConnected); els.forEach(draw); }
  document.addEventListener("click", async e => {
    const t = e.target.closest("[data-inst-go],[data-inst-x]"); if (!t) return;
    if (t.hasAttribute("data-inst-x")) { pd.set("pd_inst_hide", Date.now() + 7 * 864e5); refresh(); return; }
    if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch (x) {} deferred = null; refresh(); }
  });
  window.PDApp = {
    standalone,
    mount(sel) { const el = typeof sel === "string" ? document.querySelector(sel) : sel; if (!el) return; if (!els.includes(el)) els.push(el); draw(el); }
  };
})();
