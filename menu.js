/* Preksha's Delicacies menu (from her menu cards, Dec 2026). Prices in ₹.
   Each item has variants: the first is the base price shown on the card; the dropdown offers the rest. */
window.PD_CATS = [
  {id: "cookies", label: "Cookies", icon: "🍪", note: "Pack of 4"},
  {id: "brownies", label: "Brownies", icon: "🍫", note: "250 g · from ₹380, based on customisation"},
  {id: "bento", label: "Bento Cakes", short: "Bento", icon: "🎂", note: "250 g · from ₹280, based on customisation"},
  {id: "teacakes", label: "Tea Cakes", short: "Tea cakes", icon: "🍰", note: "500 g loaf"},
  {id: "pickles", label: "Pickles", icon: "🥭", note: "Authentic Andhra taste · no preservatives, no added colours"},
  {id: "podi", label: "Podi", icon: "🌿", note: "Homemade · no preservatives, no added colours"},
  {id: "custom", label: "Custom Cakes", short: "Custom", icon: "✨", note: "Designed around your celebration"}
];
(function () {
  const four = [{v: "Pack of 4", p: 199}];
  const br = (themed) => [{v: "Simple (250 g)", p: 380}, {v: "Themed as shown (250 g)", p: themed}];
  const bt = (themed) => [{v: "Simple (250 g)", p: 280}, {v: "Themed as shown (250 g)", p: themed}];
  const loaf = (p) => [{v: "500 g loaf", p: p}];
  const pk = [{v: "100 g", p: 114}, {v: "250 g", p: 260}];
  const pd = [{v: "100 g", p: 104}, {v: "250 g", p: 215}];
  window.PD_ITEMS = [
    {id: "c-dino", cat: "cookies", name: "Choco Dino Crunch", desc: "Rich chocolate cookie with dino sprinkles.", emoji: "🦖", variants: four},
    {id: "c-rainbow", cat: "cookies", name: "Rainbow Sprinkle Pop", desc: "A colourful sprinkles explosion.", emoji: "🌈", variants: four},
    {id: "c-teddy", cat: "cookies", name: "Teddy Bear Cookie", desc: "Sweet, buttery bear cookies.", emoji: "🧸", variants: four},
    {id: "c-unicorn", cat: "cookies", name: "Unicorn Bite", desc: "Pastel cookies with magic sprinkles.", emoji: "🦄", variants: [{v: "Pack of 4", p: 249}]},
    {id: "c-candy", cat: "cookies", name: "Candy Cloud Cookie", desc: "Fluffy cotton-candy swirl cookie.", emoji: "☁️", variants: four},
    {id: "b-monster", cat: "brownies", name: "Choco Monster Brownie", desc: "Fudgy brownie with googly eyes & chocolate chips.", emoji: "👾", img: "img/brownie-slab.jpg", variants: br(450), tag: "Kids' favourite"},
    {id: "b-gummy", cat: "brownies", name: "Gummy Bear Fudge", desc: "Chewy gummy bear fudge swirl.", emoji: "🐻", variants: br(499)},
    {id: "b-oreo", cat: "brownies", name: "Oreo Party Brownie", desc: "Oreo crumble on a fudgy brownie.", emoji: "🍪", variants: br(479)},
    {id: "b-hero", cat: "brownies", name: "Superhero Swirl", desc: "Fun swirl brownie with colourful swirls.", emoji: "🦸", variants: br(499)},
    {id: "bt-unicorn", cat: "bento", name: "Unicorn Puff Bento", desc: "Mini unicorn-themed fluffy bento cake.", emoji: "🦄", variants: bt(449)},
    {id: "bt-dino", cat: "bento", name: "Dino Land Bento", desc: "Dino-themed chocolate bento cake.", emoji: "🦕", variants: bt(499)},
    {id: "bt-candy", cat: "bento", name: "Candyland Bento", desc: "Rainbow candy-topped bento cake.", emoji: "🍭", variants: bt(449)},
    {id: "bt-puppy", cat: "bento", name: "Puppy Love Bento", desc: "Cute puppy-face bento cake.", emoji: "🐶", variants: bt(449)},
    {id: "t-rainbow", cat: "teacakes", name: "Rainbow Loaf", desc: "Colourful rainbow swirl loaf cake.", emoji: "🌈", variants: loaf(399)},
    {id: "t-banana", cat: "teacakes", name: "Choco Banana Blast", desc: "Chocolate banana swirl loaf.", emoji: "🍌", variants: loaf(449)},
    {id: "t-straw", cat: "teacakes", name: "Strawberry Pop Cake", desc: "Strawberry drizzle pop cake.", emoji: "🍓", variants: loaf(399)},
    {id: "t-vanilla", cat: "teacakes", name: "Magical Vanilla Cloud", desc: "Soft vanilla cloud cake with glitter sprinkles.", emoji: "✨", variants: loaf(399)},
    {id: "p-mango", cat: "pickles", name: "Mango Pickle (Garlic)", desc: "Classic Andhra mango pickle with garlic.", img: "img/avakaya.jpg", emoji: "🥭", variants: pk, tag: "Bestseller"},
    {id: "p-tomato", cat: "pickles", name: "Tomato Pickle", desc: "Tangy, spicy homemade tomato pickle.", emoji: "🍅", variants: pk},
    {id: "p-amla", cat: "pickles", name: "Amla Pickle", desc: "Homemade gooseberry (amla) pickle.", emoji: "🫒", variants: pk},
    {id: "pd-curry", cat: "podi", name: "Curry Leaves Podi", desc: "Fragrant karivepaku podi for rice & idli.", emoji: "🌿", variants: pd},
    {id: "pd-idli", cat: "podi", name: "Idli Podi", desc: "The perfect partner for idli & dosa.", emoji: "🍚", variants: pd},
    {id: "pd-pulihora", cat: "podi", name: "Instant Pulihora Mix (Powder)", desc: "Mix with rice for tangy pulihora in minutes.", img: "img/pulihora.jpg", emoji: "🍋", variants: pd},
    {id: "pd-gongura", cat: "podi", name: "Gongura Podi", desc: "Tangy gongura (sorrel leaf) podi.", emoji: "🍃", variants: pd},
    {id: "pd-moringa", cat: "podi", name: "Moringa Podi", desc: "Wholesome drumstick-leaf podi.", emoji: "🌱", variants: pd},
    {id: "pd-sesame", cat: "podi", name: "Sesame Podi", desc: "Nutty, roasted sesame (nuvvula) podi.", emoji: "🌰", variants: pd},
    {id: "custom", cat: "custom", name: "Custom Celebration Cakes", desc: "Birthday and party cakes designed around your theme. Share your idea and get a quote on WhatsApp.", img: "img/carousel-cake.jpg", emoji: "🎂", variants: [{v: "Quote on WhatsApp", p: 0}], tag: "Made to order"}
  ];
})();

/* Apply the admin's live changes (prices, out of stock) from the backend. Each item gets its own copy of its variants. */
window.PD_APPLY_MENU = function (ov) {
  ov = ov || {};
  window.PD_ITEMS.forEach(function (it) {
    if (!it._base) { it.variants = it.variants.map(function (v) { return {v: v.v, p: v.p}; }); it._base = it.variants.map(function (v) { return v.p; }); }
    const o = ov[it.id] || {};
    it.out = !!o.out;
    it.variants.forEach(function (v, i) { const p = o.prices && o.prices[v.v]; v.p = typeof p === "number" ? p : it._base[i]; });
  });
};
