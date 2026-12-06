/* Illustrated product pictures (SVG), used where we don't have a real photo yet.
   Shown with an "Illustration" badge + "for representation only" note. */
(function () {
  const P = {
    "c-dino":     {k: "cookie", bg: ["#fff4dc", "#ffd99a"], dough: "#7a4527", edge: "#5a3019", chip: "#2b1a14", spr: ["#6fd08c", "#3fa86a", "#ffffff"], e: "🦖"},
    "c-rainbow":  {k: "cookie", bg: ["#fff4dc", "#ffd99a"], dough: "#f3d3a0", edge: "#d9ad6c", spr: ["#ff6b6b", "#ffb347", "#ffe066", "#6fd08c", "#5ab0ff", "#b78cff"], n: 26, e: "🌈"},
    "c-teddy":    {k: "cookie", bg: ["#fff4dc", "#ffd99a"], dough: "#e3ad6a", edge: "#bf8545", chip: "#6b3a26", ears: true, spr: [], e: "🧸"},
    "c-unicorn":  {k: "cookie", bg: ["#fdeefa", "#f6c8e6"], dough: "#f9d4e6", edge: "#e8a9c8", spr: ["#b78cff", "#7fd3ff", "#ffe066", "#ffffff"], n: 22, e: "🦄"},
    "c-candy":    {k: "cookie", bg: ["#eef6ff", "#c8e2ff"], dough: "#f4e4ff", edge: "#d3b5ee", swirl: "#f59ab5", spr: ["#7fd3ff", "#ffffff"], n: 10, e: "☁️"},
    "b-gummy":    {k: "brownie", bg: ["#f5ecff", "#d9bff7"], top: "#4a2617", side: "#3a1d12", gum: ["#ff5a6e", "#ffc93c", "#5fd36b", "#ff8c42"], e: "🐻"},
    "b-oreo":     {k: "brownie", bg: ["#f5ecff", "#d9bff7"], top: "#4a2617", side: "#3a1d12", oreo: true, e: "🍪"},
    "b-hero":     {k: "brownie", bg: ["#f5ecff", "#d9bff7"], top: "#4a2617", side: "#3a1d12", swirl: ["#e63946", "#3a86ff", "#ffd60a"], e: "🦸"},
    "bt-unicorn": {k: "bento", bg: ["#fdeefa", "#f6c8e6"], cake: "#fbd3e6", drip: "#c9b6ff", dots: "#ffffff", e: "🦄"},
    "bt-dino":    {k: "bento", bg: ["#e8f7ef", "#b6e6cf"], cake: "#7a4527", drip: "#4a2617", dots: "#7ed48f", e: "🦕"},
    "bt-candy":   {k: "bento", bg: ["#fff4f8", "#ffd1e1"], cake: "#fffaf5", drip: "#f59ab5", dots: "#5ab0ff", rainbow: true, e: "🍭"},
    "bt-puppy":   {k: "bento", bg: ["#fff4e6", "#f6d7b0"], cake: "#f6e1c6", drip: "#a0663b", dots: "#ffffff", e: "🐶"},
    "t-rainbow":  {k: "loaf", bg: ["#fff0f0", "#ffc9c9"], crumb: "#fff1d6", crust: "#d79a52", sw: ["#ff6b6b", "#ffb347", "#6fd08c", "#5ab0ff", "#b78cff"], e: "🌈"},
    "t-banana":   {k: "loaf", bg: ["#fff7dc", "#ffe08a"], crumb: "#e9c47e", crust: "#9a5b2a", sw: ["#5a3220"], drizzle: "#4a2617", e: "🍌"},
    "t-straw":    {k: "loaf", bg: ["#fff0f2", "#ffc6cf"], crumb: "#ffece6", crust: "#d6935a", sw: ["#ec5c78"], drizzle: "#ff8fa5", e: "🍓"},
    "t-vanilla":  {k: "loaf", bg: ["#f4f1ff", "#d8d0ff"], crumb: "#fff4d8", crust: "#d9a35e", sw: [], drizzle: "#ffffff", glitter: true, e: "✨"},
    "p-tomato":   {k: "jar", bg: ["#fff8dc", "#f6e08a"], fill: "#c0331c", bits: "#7a1d0e", label: "Tomato", e: "🍅"},
    "p-amla":     {k: "jar", bg: ["#fff8dc", "#f6e08a"], fill: "#8c8a2e", bits: "#5b5a16", label: "Amla", e: "🫒"},
    "pd-curry":   {k: "bowl", bg: ["#f1f8e6", "#cfe7b1"], pow: "#55702c", spk: "#2f4318", e: "🌿"},
    "pd-idli":    {k: "bowl", bg: ["#fff1e4", "#f6cfa8"], pow: "#b5562a", spk: "#6e2d12", e: "🍚"},
    "pd-gongura": {k: "bowl", bg: ["#f9ece8", "#e8c1b6"], pow: "#7a3b2e", spk: "#3e1a12", e: "🍃"},
    "pd-moringa": {k: "bowl", bg: ["#f1f8e6", "#cfe7b1"], pow: "#6f8f3a", spk: "#3d5418", e: "🌱"},
    "pd-sesame":  {k: "bowl", bg: ["#fbf4e6", "#ecd8b0"], pow: "#c9a26b", spk: "#fff6e0", e: "🌰"}
  };
  const rng = seed => { let s = 0; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0; s = s % 2147483646 + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];

  function base(id, p) {
    return `<defs><radialGradient id="bg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${p.bg[0]}"/><stop offset="1" stop-color="${p.bg[1]}"/></radialGradient>
      <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#3b2016" flood-opacity=".18"/></filter></defs>
      <rect width="240" height="240" fill="url(#bg)"/>` + confetti(id, p);
  }
  function confetti(id, p) {
    const r = rng(id + "bg"); let s = "";
    for (let i = 0; i < 14; i++) { const x = r() * 240, y = r() * 110, a = r() * 180; s += `<rect x="${x}" y="${y}" width="9" height="3" rx="1.5" fill="#fff" opacity=".55" transform="rotate(${a} ${x} ${y})"/>`; }
    return s;
  }
  const plate = `<ellipse cx="120" cy="196" rx="96" ry="22" fill="#3b2016" opacity=".10"/><ellipse cx="120" cy="190" rx="92" ry="22" fill="#fffdfb"/><ellipse cx="120" cy="188" rx="74" ry="15" fill="none" stroke="#f1e3da" stroke-width="2"/>`;
  const sticker = e => `<g filter="url(#sh)"><circle cx="196" cy="44" r="27" fill="#fffdfb"/></g><text x="196" y="55" font-size="30" text-anchor="middle">${e}</text>`;

  function sprinkles(r, cx, cy, rad, cols, n) {
    let s = "";
    for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * rad, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * .9;
      s += `<rect x="${(x - 4).toFixed(1)}" y="${(y - 1.4).toFixed(1)}" width="8" height="2.8" rx="1.4" fill="${pick(r, cols)}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }
    return s;
  }
  function cookie(id, p) {
    const r = rng(id); let s = plate;
    const one = (cx, cy, R, front) => {
      let c = "";
      if (p.ears && front) c += `<circle cx="${cx - R * .62}" cy="${cy - R * .7}" r="${R * .32}" fill="${p.dough}" stroke="${p.edge}" stroke-width="3"/><circle cx="${cx + R * .62}" cy="${cy - R * .7}" r="${R * .32}" fill="${p.dough}" stroke="${p.edge}" stroke-width="3"/><circle cx="${cx - R * .62}" cy="${cy - R * .7}" r="${R * .15}" fill="${p.edge}"/><circle cx="${cx + R * .62}" cy="${cy - R * .7}" r="${R * .15}" fill="${p.edge}"/>`;
      c += `<g filter="url(#sh)"><path d="M${cx - R} ${cy} a${R} ${R * .92} 0 1 0 ${2 * R} 0 a${R} ${R * .92} 0 1 0 ${-2 * R} 0" fill="${p.dough}"/></g>`;
      c += `<ellipse cx="${cx}" cy="${cy}" rx="${R - 5}" ry="${R * .92 - 5}" fill="none" stroke="${p.edge}" stroke-width="2.5" stroke-dasharray="7 9" opacity=".7"/>`;
      if (p.swirl) c += `<path d="M${cx - R * .5} ${cy} q${R * .25} ${-R * .5} ${R * .5} 0 t${R * .5} 0 M${cx - R * .3} ${cy + R * .35} q${R * .3} ${-R * .35} ${R * .6} 0" fill="none" stroke="${p.swirl}" stroke-width="6" stroke-linecap="round"/>`;
      if (p.chip) for (let i = 0; i < 7; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * R * .7; c += `<ellipse cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d * .9).toFixed(1)}" rx="${4 + r() * 3}" ry="${3 + r() * 2.5}" fill="${p.chip}"/>`; }
      if (p.ears && front) c += `<circle cx="${cx - R * .3}" cy="${cy - R * .15}" r="4" fill="#3b2016"/><circle cx="${cx + R * .3}" cy="${cy - R * .15}" r="4" fill="#3b2016"/><ellipse cx="${cx}" cy="${cy + R * .22}" rx="${R * .3}" ry="${R * .22}" fill="#f3d3a0"/><ellipse cx="${cx}" cy="${cy + R * .14}" rx="5" ry="3.5" fill="#3b2016"/>`;
      if (p.spr.length) c += sprinkles(r, cx, cy, R * .75, p.spr, p.n || 14);
      return c;
    };
    s += one(78, 140, 46) + one(162, 140, 46) + one(120, 160, 52, true);
    return s;
  }
  function brownie(id, p) {
    const r = rng(id); let s = plate;
    const block = (x, y, w, h, d) => {
      let c = `<g filter="url(#sh)"><path d="M${x} ${y} l${d} ${-d * .8} h${w} v${h} l${-d} ${d * .8} z" fill="${p.side}"/></g>`;
      c += `<path d="M${x} ${y} h${w} v${h} h${-w} z" fill="${p.side}"/><path d="M${x + w} ${y} l${d} ${-d * .8} v${h} l${-d} ${d * .8} z" fill="#2a140c"/>`;
      c += `<path d="M${x} ${y} l${d} ${-d * .8} h${w} l${-d} ${d * .8} z" fill="${p.top}"/>`;
      for (let i = 0; i < 5; i++) c += `<circle cx="${x + 6 + r() * (w - 12)}" cy="${y + 8 + r() * (h - 14)}" r="${1.5 + r() * 1.5}" fill="#2a140c" opacity=".6"/>`;
      return c;
    };
    s += block(46, 146, 82, 40, 34) + block(112, 136, 76, 44, 30);
    const tops = [[62, 128, 90, 16], [124, 116, 80, 14]];
    tops.forEach(([x, y, w, hh]) => {
      if (p.gum) for (let i = 0; i < 5; i++) { const gx = x + r() * (w - 16), gy = y + r() * hh - 8, col = pick(r, p.gum);
        s += `<g transform="translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${(r() * 40 - 20).toFixed(0)})"><circle cx="0" cy="-7" r="4.5" fill="${col}"/><circle cx="-4.5" cy="-10" r="2.2" fill="${col}"/><circle cx="4.5" cy="-10" r="2.2" fill="${col}"/><rect x="-5.5" y="-4" width="11" height="12" rx="5" fill="${col}"/><rect x="-4" y="-3" width="3" height="6" rx="1.5" fill="#fff" opacity=".4"/></g>`; }
      if (p.oreo) for (let i = 0; i < 3; i++) { const ox = x + 10 + i * (w / 3), oy = y + r() * hh - 6;
        s += `<g filter="url(#sh)"><ellipse cx="${ox}" cy="${oy}" rx="11" ry="6" fill="#1d1d1f"/></g><ellipse cx="${ox}" cy="${oy - 2.5}" rx="11" ry="6" fill="#f4f1ea"/><ellipse cx="${ox}" cy="${oy - 5}" rx="11" ry="6" fill="#262628"/><ellipse cx="${ox}" cy="${oy - 5}" rx="6" ry="3" fill="none" stroke="#3a3a3c" stroke-width="1.2"/>`;
        for (let j = 0; j < 5; j++) s += `<rect x="${x + r() * w}" y="${y + r() * hh - 6}" width="4" height="3" rx="1" fill="#1d1d1f"/>`; }
      if (p.swirl) p.swirl.forEach((col, j) => { s += `<path d="M${x + 4} ${y + 2 + j * 5} q${w * .25} ${-10} ${w * .5} 0 t${w * .5} 0" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity=".95"/>`; });
    });
    return s;
  }
  function bento(id, p) {
    const r = rng(id); let s = `<ellipse cx="120" cy="198" rx="92" ry="16" fill="#3b2016" opacity=".12"/>`;
    s += `<path d="M50 70 h140 l6 72 h-152 z" fill="#e8bd88"/><path d="M50 70 h140 l1 8 h-142 z" fill="#d9a66c"/>`;
    s += `<g filter="url(#sh)"><rect x="66" y="96" width="108" height="62" rx="10" fill="${p.cake}"/></g><ellipse cx="120" cy="98" rx="54" ry="16" fill="${p.cake}"/><ellipse cx="120" cy="98" rx="54" ry="16" fill="#fff" opacity=".25"/>`;
    let d = `M66 100 `; for (let i = 0; i < 8; i++) { const x = 66 + i * 13.5, h = 10 + r() * 16; d += `L${x + 3} ${100 + h} q4 6 8 0 L${x + 13.5} 104 `; }
    s += `<path d="${d} L174 100 Z" fill="${p.drip}"/><ellipse cx="120" cy="96" rx="52" ry="14" fill="${p.drip}"/>`;
    for (let i = 0; i < 13; i++) { const a = Math.PI + i / 12 * Math.PI; s += `<circle cx="${(120 + Math.cos(a) * 46).toFixed(1)}" cy="${(96 - Math.sin(a) * 11).toFixed(1)}" r="4.2" fill="${p.dots}"/>`; }
    for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; s += `<circle cx="${(120 + Math.cos(a) * 52).toFixed(1)}" cy="${(146 + Math.sin(a) * 6).toFixed(1)}" r="4.5" fill="${p.dots}" stroke="${p.drip}" stroke-width="1"/>`; }
    s += `<path d="M40 142 h160 l-10 52 h-140 z" fill="#d8a66e"/><path d="M40 142 h160 l-2 8 h-156 z" fill="#c38d55"/><path d="M100 160 h40" stroke="#c38d55" stroke-width="4" stroke-linecap="round"/>`;
    if (p.rainbow) s += sprinkles(r, 120, 94, 38, ["#ff6b6b", "#ffb347", "#ffe066", "#6fd08c", "#5ab0ff", "#b78cff"], 22);
    s += `<path d="M98 92 q8 -8 16 0 t16 0 t14 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
    return s;
  }
  function loaf(id, p) {
    let s = plate;
    s += `<g filter="url(#sh)"><path d="M40 176 v-46 q0 -34 40 -34 h86 q36 0 36 34 v46 z" fill="${p.crust}"/></g>`;
    s += `<path d="M44 176 v-44 q0 -30 34 -30 h0 q34 0 34 30 v44 z" fill="${p.crumb}"/>`;
    p.sw.forEach((col, i) => { const y = 122 + i * (p.sw.length > 2 ? 9 : 16); s += `<path d="M50 ${y} q14 -12 28 0 t28 0" fill="none" stroke="${col}" stroke-width="${p.sw.length > 2 ? 7 : 9}" stroke-linecap="round"/>`; });
    if (p.drizzle) s += `<path d="M42 112 q20 -22 70 -18 q50 -6 86 12 l-2 8 q-4 10 -8 0 q-10 6 -14 -2 q-6 14 -12 0 q-12 8 -16 -2 q-8 12 -14 0 q-16 6 -24 -4 q-6 14 -12 2 q-14 6 -22 -2 q-6 12 -12 2 q-10 2 -20 -6 z" fill="${p.drizzle}" opacity=".95"/>`;
    if (p.glitter) { const r = rng(id); for (let i = 0; i < 16; i++) { const x = 50 + r() * 140, y = 92 + r() * 22; s += `<path d="M${x} ${y - 4} l1.2 2.8 l2.8 1.2 l-2.8 1.2 l-1.2 2.8 l-1.2 -2.8 l-2.8 -1.2 l2.8 -1.2 z" fill="${pick(r, ["#ffd60a", "#b78cff", "#7fd3ff", "#ff8fa5"])}"/>`; } }
    for (let i = 0; i < 6; i++) s += `<circle cx="${58 + i * 9}" cy="${150 + (i % 3) * 7}" r="1.6" fill="${p.crust}" opacity=".5"/>`;
    return s;
  }
  function jar(id, p) {
    const r = rng(id); let s = `<ellipse cx="120" cy="198" rx="70" ry="12" fill="#3b2016" opacity=".14"/>`;
    s += `<g filter="url(#sh)"><rect x="66" y="74" width="108" height="122" rx="22" fill="#eaf4f7" opacity=".95"/></g>`;
    s += `<rect x="72" y="104" width="96" height="86" rx="16" fill="${p.fill}"/>`;
    for (let i = 0; i < 26; i++) s += `<ellipse cx="${(78 + r() * 84).toFixed(1)}" cy="${(108 + r() * 78).toFixed(1)}" rx="${2 + r() * 4}" ry="${1.5 + r() * 3}" fill="${pick(r, [p.bits, "#f2c14e", "#3b2016"])}" opacity=".8"/>`;
    s += `<rect x="78" y="80" width="12" height="104" rx="6" fill="#fff" opacity=".45"/>`;
    s += `<rect x="62" y="58" width="116" height="22" rx="8" fill="#c0392b"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${64 + i * 19}" y="58" width="9" height="22" fill="#fff" opacity=".35"/>`;
    s += `<path d="M60 80 q8 14 18 4 q10 14 20 2 q10 14 22 2 q10 14 22 2 q10 14 18 2 q8 12 18 -12 z" fill="#c0392b"/><rect x="60" y="78" width="120" height="5" rx="2.5" fill="#8a5a2b"/>`;
    s += `<rect x="86" y="128" width="68" height="34" rx="8" fill="#fffaf0"/><text x="120" y="151" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#3b2016" text-anchor="middle">${p.label}</text>`;
    return s;
  }
  function bowl(id, p) {
    const r = rng(id); let s = `<ellipse cx="120" cy="196" rx="94" ry="14" fill="#3b2016" opacity=".13"/>`;
    s += `<path d="M84 98 q36 -48 72 0 z" fill="${p.pow}"/>`;
    s += `<g filter="url(#sh)"><path d="M38 116 h164 q-8 72 -82 72 q-74 0 -82 -72 z" fill="#b5653a"/></g>`;
    s += `<ellipse cx="120" cy="116" rx="82" ry="20" fill="#8f4a26"/><ellipse cx="120" cy="114" rx="76" ry="16" fill="${p.pow}"/>`;
    s += `<path d="M56 112 q64 -64 128 0" fill="${p.pow}"/>`;
    for (let i = 0; i < 40; i++) s += `<circle cx="${(62 + r() * 116).toFixed(1)}" cy="${(80 + r() * 40).toFixed(1)}" r="${(0.8 + r() * 1.6).toFixed(1)}" fill="${p.spk}" opacity=".7"/>`;
    s += `<path d="M48 140 q72 26 144 0" fill="none" stroke="#d9874f" stroke-width="4" opacity=".7"/>`;
    s += `<g transform="rotate(-24 170 150)"><rect x="150" y="146" width="80" height="8" rx="4" fill="#c89157"/><ellipse cx="150" cy="150" rx="16" ry="10" fill="#c89157"/><ellipse cx="150" cy="149" rx="11" ry="6" fill="${p.pow}"/></g>`;
    return s;
  }
  const K = {cookie, brownie, bento, loaf, jar, bowl};
  const cache = {};
  window.PD_ART = function (it) {
    const p = P[it.id]; if (!p) return "";
    if (!cache[it.id]) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">${base(it.id, p)}${K[p.k](it.id, p)}${sticker(p.e)}</svg>`;
      cache[it.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    return cache[it.id];
  };
})();
