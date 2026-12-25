/* Tiny client for the Preksha's Delicacies order backend (Google Apps Script web app). */
window.PD_API = "https://script.google.com/macros/s/AKfycbzfasjTN6B-gxDfoPAIrC6bFvsQvotgEjJS-4SwDOcJ6KFxvDGpIQm7n1pclJLv5Y0/exec";
window.PD_WA = "917989643782";
window.PD_TEL = "+917989643782";
/* WhatsApp: on phones open the app from THIS page (no extra browser tab); on computers use a new tab (WhatsApp Web). */
window.PD_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
window.PD_WA_URL = function (text) { return "https://wa.me/" + window.PD_WA + "?text=" + encodeURIComponent(text || ""); };
window.PD_WA_OPEN = function (text) {
  if (window.PD_PHONE) location.href = "whatsapp://send?phone=" + window.PD_WA + "&text=" + encodeURIComponent(text || "");
  else window.open(window.PD_WA_URL(text), "_blank", "noopener");
};
document.addEventListener("click", function (e) {           // any wa.me link: same behaviour
  const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
  if (!a || !window.PD_PHONE) return;
  e.preventDefault();
  const u = new URL(a.href); location.href = "whatsapp://send?phone=" + u.pathname.slice(1) + "&text=" + encodeURIComponent(u.searchParams.get("text") || "");
});
window.pd = {
  async call(action, data) {
    const res = await fetch(window.PD_API, {method: "POST", body: JSON.stringify(Object.assign({action}, data || {}))});
    const j = await res.json();
    if (!j.ok) { const e = new Error(j.error || "Something went wrong"); e.code = j.error; throw e; }
    return j;
  },
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  rupee(n) { return "₹" + Number(n || 0).toLocaleString("en-IN"); },
  esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c])); },
  niceDate(s) { if (!s) return ""; const d = new Date(String(s).length === 10 ? s + "T00:00:00" : s); return isNaN(d) ? String(s) : d.toLocaleDateString("en-IN", {weekday: "short", day: "numeric", month: "short", year: "numeric"}); },
  niceTime(s) { const d = new Date(s); return isNaN(d) ? "" : d.toLocaleString("en-IN", {day: "numeric", month: "short", hour: "numeric", minute: "2-digit"}); },
  STEPS: ["Placed", "Confirmed", "Preparing", "Ready / Out for delivery", "Delivered"],
  stepIndex(status) {
    if (status === "Ready for pickup" || status === "Out for delivery") return 3;
    return {Placed: 0, Confirmed: 1, Preparing: 2, Delivered: 4}[status] ?? 0;
  }
};
/* Saved copy of the customer's own orders, so Orders/History opens at once and refreshes behind the scenes.
   Kept next to the login (same storage), only shown to the same Gmail, wiped on log out. */
pd.ordersGet = email => { for (const s of ["localStorage", "sessionStorage"]) { try { const c = JSON.parse(window[s].getItem("pd_orders") || "null"); if (c && c.email === email && Array.isArray(c.orders)) return c.orders; } catch (e) {} } return null; };
pd.ordersClear = () => { for (const s of ["localStorage", "sessionStorage"]) { try { window[s].removeItem("pd_orders"); } catch (e) {} } };
pd.ordersSet = (email, orders) => { if (!email) return; pd.ordersClear(); try { (localStorage.getItem("pd_session") ? localStorage : sessionStorage).setItem("pd_orders", JSON.stringify({email, orders})); } catch (e) {} };
pd.isGmail = e => /^[a-z0-9](?:[a-z0-9.+_-]{0,62}[a-z0-9])?@gmail\.com$/.test(String(e||"").trim().toLowerCase()) && !String(e).includes("..");
pd.normPhone = p => { let d=String(p||"").replace(/\D/g,""); if(d.length===12&&d.startsWith("91")) d=d.slice(2); if(d.length===11&&d.startsWith("0")) d=d.slice(1); return /^[6-9]\d{9}$/.test(d)?d:""; };

/* ---- Local test mode: only on localhost with ?mock=1. Fake data in localStorage; never touches the real Sheet. ---- */
(function(){
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (local && /[?&]mock=1/.test(location.search)) pd.set("pd_mock", true);
  if (!(local && pd.get("pd_mock", false))) return;
  window.PD_API = "mock://local";
  const db = () => pd.get("pd_mockdb", {orders: [], customers: {}, sessions: {}, seq: 0, pending: {}});
  const save = d => pd.set("pd_mockdb", d);
  const tok = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
  const need = (d, t, role) => { const s = d.sessions[t]; if (!s || s.role !== role) throw new Error("SESSION_EXPIRED"); return s; };
  const log = (o, from, to, by, note) => { (o.history = o.history || []).push({at: new Date().toISOString(), from, to, by, note: note || ""}); };
  const STAT = ["Placed","Confirmed","Preparing","Ready for pickup","Out for delivery","Delivered","Cancelled"];
  const A = {
    placeOrder(r, d) { const o = r.order; const phone = pd.normPhone(o.phone); if (!phone) throw new Error("Please enter a valid 10-digit mobile number");
      const s = r.token && d.sessions[r.token]; d.seq++; const id = "PD" + new Date().toISOString().slice(2,10).replace(/-/g,"") + "-" + String(d.seq).padStart(4,"0");
      const items = o.items.map(i => ({...i})); const out = items.find(i => (d.menu || {})[i.id] && d.menu[i.id].out); if (out) throw new Error(out.name + " is out of stock right now. Please remove it from your cart."); const sub = items.reduce((a,i)=>a+i.price*i.qty,0);
      const ord = {id, createdAt: new Date().toISOString(), email: s ? s.email : "", name: o.name, phone, mode: o.mode, address: o.address, neededOn: o.neededOn, notes: o.notes, items, subtotal: sub, deliveryFee: 0, discount: 0, total: sub, status: "Placed", adminNote: "", cancelReason: "", history: []};
      log(ord, "", "Placed", s ? "You" : "You", "Order placed on website (WhatsApp opened)"); d.orders.unshift(ord); return {orderId: id, subtotal: sub}; },
    trackOrder(r, d) { const o = d.orders.find(x => x.id === String(r.orderId).trim().toUpperCase()); if (!o || o.phone.slice(-4) !== String(r.phoneLast4)) throw new Error("Order not found"); return {order: o}; },
    signupStart(r, d) { const e = String(r.email).trim().toLowerCase(); if (!pd.isGmail(e)) throw new Error("Please use a valid Gmail address (ending with @gmail.com)"); if (r.phone && !pd.normPhone(r.phone)) throw new Error("Mobile number looks wrong. Leave it empty or enter 10 digits."); if (String(r.password).length < 8) throw new Error("Password must be at least 8 characters"); if (d.customers[e]) throw new Error("An account with this Gmail already exists. Please log in.");
      d.pending[e] = {name: r.name, phone: r.phone ? pd.normPhone(r.phone) : "", password: r.password, code: "123456"}; return {sent: true}; },
    signupVerify(r, d) { const e = String(r.email).trim().toLowerCase(); const p = d.pending[e]; if (!p) throw new Error("Code expired. Please sign up again."); if (String(r.code).trim() !== p.code) throw new Error("Wrong code. Please check your Gmail and try again.");
      d.customers[e] = {email: e, name: p.name, phone: p.phone, address: "", password: p.password}; delete d.pending[e]; const t = tok(); d.sessions[t] = {email: e, role: "customer"}; return {token: t, profile: A.me({token: t}, d).profile}; },
    login(r, d) { const e = String(r.email).trim().toLowerCase(); const c = d.customers[e]; if (!c || c.password !== r.password) throw new Error("Wrong email or password"); const t = tok(); d.sessions[t] = {email: e, role: "customer"}; return {token: t, profile: A.me({token: t}, d).profile}; },
    logout(r, d) { delete d.sessions[r.token]; return {}; },
    me(r, d) { const s = need(d, r.token, "customer"); const c = d.customers[s.email]; return {profile: {email: c.email, name: c.name, phone: c.phone, address: c.address}}; },
    myOrders(r, d) { const s = need(d, r.token, "customer"); return {orders: d.orders.filter(o => o.email === s.email)}; },
    updateAddress(r, d) { const s = need(d, r.token, "customer"); const o = d.orders.find(x => x.id === r.orderId && x.email === s.email); if (!o) throw new Error("Order not found"); if (o.status !== "Placed") throw new Error("This order is already confirmed. Please call us to change it."); o.mode = r.mode; o.address = r.address; log(o, o.status, o.status, "You", "Customer updated " + r.mode.toLowerCase() + " details"); return {order: o}; },
    cancelOrder(r, d) { const s = need(d, r.token, "customer"); const o = d.orders.find(x => x.id === r.orderId && x.email === s.email); if (!o) throw new Error("Order not found"); if (o.status !== "Placed") throw new Error("This order is already confirmed. Please call us to cancel."); log(o, o.status, "Cancelled", "You", r.reason || "Cancelled by customer"); o.status = "Cancelled"; o.cancelReason = r.reason || "Cancelled by customer"; return {order: o}; },
    adminLogin(r, d) { if (r.user !== "test" || r.password !== "local-test-only") throw new Error("Wrong username or password"); const t = tok(); d.sessions[t] = {email: "admin", role: "admin"}; return {token: t, user: "test"}; },
    devStatus(r, d) { return {configured: !!d.dev}; },
    devSetup(r, d) { if (r.setupCode !== "local-code") throw new Error("Wrong setup code"); d.dev = r.password; const t = tok(); d.sessions[t] = {email: "xora", role: "admin"}; return {token: t, user: "XORA"}; },
    devLogin(r, d) { if (String(r.user).toLowerCase() !== "xora" || r.password !== d.dev) throw new Error("Wrong username or password"); const t = tok(); d.sessions[t] = {email: "xora", role: "admin"}; return {token: t, user: "XORA"}; },
    adminChangePassword(r, d) { need(d, r.token, "admin"); return {}; },
    changePassword(r, d) { const s = need(d, r.token, "customer"); const c = d.customers[s.email]; if (c.password !== r.oldPassword) throw new Error("Current password is wrong"); if (String(r.newPassword).length < 8) throw new Error("New password must be at least 8 characters"); c.password = r.newPassword; return {}; },
    adminCustomers(r, d) { need(d, r.token, "admin"); return {customers: Object.values(d.customers).map(c => { const mine = d.orders.filter(o => o.email === c.email); return {email: c.email, name: c.name, phone: c.phone, orders: mine.length, spent: mine.filter(o => o.status !== "Cancelled").reduce((a, o) => a + o.total, 0)}; })}; },
    adminResetPassword(r, d) { need(d, r.token, "admin"); const c = d.customers[String(r.email).toLowerCase()]; if (!c) throw new Error("Customer not found"); c.password = "Cake-" + (1000 + Math.floor(Math.random() * 9000)) + "-Mango"; Object.keys(d.sessions).forEach(t => { if (d.sessions[t].email === c.email) delete d.sessions[t]; }); return {tempPassword: c.password}; },
    menu(r, d) { return {menu: d.menu || {}}; },
    adminMenuSet(r, d) { need(d, r.token, "admin"); d.menu = d.menu || {}; const c = d.menu[r.id] || {}; if (r.out !== undefined) c.out = !!r.out; if (r.prices) c.prices = Object.assign(c.prices || {}, r.prices); d.menu[r.id] = c; return {menu: d.menu}; },
    adminOrders(r, d) { need(d, r.token, "admin"); return {orders: d.orders, statuses: STAT}; },
    adminUpdate(r, d) { need(d, r.token, "admin"); const o = d.orders.find(x => x.id === r.orderId); if (!o) throw new Error("Order not found");
      if (r.items) { o.items = r.items; o.subtotal = r.items.reduce((a,i)=>a+(+i.price||0)*(+i.qty||1),0); }
      ["deliveryFee","discount"].forEach(k => { if (r[k] !== undefined) o[k] = Math.max(0, +r[k] || 0); });
      ["adminNote","neededOn","mode","address"].forEach(k => { if (r[k] !== undefined) o[k] = r[k]; });
      o.total = Math.max(0, o.subtotal + o.deliveryFee - o.discount);
      if (r.status && r.status !== o.status) { log(o, o.status, r.status, "Preksha", r.reason); o.status = r.status; if (r.status === "Cancelled") o.cancelReason = r.reason || ""; }
      return {order: o}; }
  };
  pd.call = async function (action, data) {
    await new Promise(r => setTimeout(r, 250));
    const d = db(); const fn = A[action]; if (!fn) throw new Error("Unknown action");
    let res; try { res = fn(data || {}, d); } catch (e) { e.code = e.message; throw e; } save(d); return Object.assign({ok: true}, JSON.parse(JSON.stringify(res)));
  };
  console.info("PD: local test mode (fake data). Admin test login: test / local-test-only; sign-up code 123456");
})();
