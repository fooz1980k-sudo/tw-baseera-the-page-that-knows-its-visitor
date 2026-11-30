import { LitElement as wt, nothing as V, html as f, css as st } from "lit";
import { property as vt, state as G } from "lit/decorators.js";
const k = () => window.salla ?? window.Salla, O = async () => {
  var t, e;
  try {
    await ((e = (t = k()) == null ? void 0 : t.onReady) == null ? void 0 : e.call(t));
  } catch {
  }
}, ct = () => {
  var t, e, a, i, r;
  try {
    const n = ((e = (t = k()) == null ? void 0 : t.lang) == null ? void 0 : e.locale) ?? ((r = (i = (a = k()) == null ? void 0 : a.config) == null ? void 0 : i.get) == null ? void 0 : r.call(i, "user.language_code"));
    if (typeof n == "string" && n) return n.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, lt = () => ct() === "en", v = (t, e) => lt() ? e : t, dt = (t) => {
  var e, a, i;
  try {
    return (i = (a = (e = k()) == null ? void 0 : e.config) == null ? void 0 : a.get) == null ? void 0 : i.call(a, t);
  } catch {
    return;
  }
}, w = (t, e = "") => {
  if (t == null) return e;
  if (typeof t == "string") {
    const a = t.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return w(JSON.parse(a), e);
      } catch {
      }
    return a || e;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const a = t, i = a[ct()] ?? a.ar ?? a.en ?? Object.values(a).find((r) => typeof r == "string" && r);
    return typeof i == "string" && i.trim() ? i : e;
  }
  return e;
}, m = (t, e = "") => {
  const a = Array.isArray(t) ? t[0] : t, i = typeof a == "object" && a ? a.value : a;
  return i == null || i === "" ? e : String(i);
}, b = (t, e = 0) => {
  const a = Number(t);
  return t === "" || t == null || !Number.isFinite(a) ? e : a;
}, g = (t, e = !1) => t == null || t === "" ? e : t === !0 || t === "true" || t === 1 || t === "1", Q = (t) => Array.isArray(t) ? t : [], $ = (t) => {
  const e = typeof t == "object" && t ? t.amount : t, a = Number(e);
  return Number.isFinite(a) ? a : 0;
}, kt = (t) => {
  if (!t) return null;
  const e = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(e) && e > Date.now() ? e : null;
};
function ut(t) {
  var s, o, l, u, d, h, y, p, C;
  const e = $(t == null ? void 0 : t.sale_price), a = $((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), i = e && e < a ? e : $(t == null ? void 0 : t.price) || a, r = Math.max($(t == null ? void 0 : t.regular_price), $(t == null ? void 0 : t.price), i), n = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((F) => String((F == null ? void 0 : F.url) ?? F ?? "")).filter(Boolean), c = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((s = t == null ? void 0 : t.image) == null ? void 0 : s.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? n[0] ?? ""),
    images: n,
    price: i,
    regular: r,
    discount: r > i ? Math.round((1 - i / r) * 100) : 0,
    rating: $(((o = t == null ? void 0 : t.rating) == null ? void 0 : o.stars) ?? ((l = t == null ? void 0 : t.rating) == null ? void 0 : l.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: $((u = t == null ? void 0 : t.rating) == null ? void 0 : u.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : $(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: c == null || c === "" || !Number.isFinite(Number(c)) ? null : Number(c),
    endsAt: kt((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((d = t == null ? void 0 : t.category) == null ? void 0 : d.name) ?? ((y = (h = t == null ? void 0 : t.categories) == null ? void 0 : h[0]) == null ? void 0 : y.name) ?? ""),
    brand: String(((p = t == null ? void 0 : t.brand) == null ? void 0 : p.name) ?? ""),
    promo: String(((C = t == null ? void 0 : t.promotion) == null ? void 0 : C.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const _t = (t) => (Array.isArray(t) ? t : []).map((e) => Number(typeof e == "object" && e ? e.value : e)).filter((e) => Number.isFinite(e) && e > 0), D = /* @__PURE__ */ new Map();
async function $t(t) {
  var i, r, n;
  const e = (i = k()) == null ? void 0 : i.product;
  if (!e) return null;
  const a = e.getDetails ? e.getDetails.bind(e) : (n = (r = e.api) == null ? void 0 : r.getDetails) == null ? void 0 : n.bind(e.api);
  if (!a) return null;
  try {
    const c = await a(t, ["images", "sold_quantity", "category"]), s = ut((c == null ? void 0 : c.data) ?? c);
    return s.name ? s : null;
  } catch {
    return null;
  }
}
async function At(t) {
  await O();
  const e = "ids:" + t.join(",");
  return D.has(e) || D.set(e, Promise.all(t.map($t)).then((a) => a.filter((i) => !!i))), D.get(e);
}
async function Z(t, e = [], a = 12) {
  await O();
  const i = `src:${t}:${e.join(",")}:${a}`;
  return D.has(i) || D.set(i, (async () => {
    var c, s, o, l;
    const r = (c = k()) == null ? void 0 : c.product, n = r != null && r.fetch ? r.fetch.bind(r) : (o = (s = r == null ? void 0 : r.api) == null ? void 0 : s.fetch) == null ? void 0 : o.bind(r.api);
    if (!n) return [];
    try {
      const u = { source: t, per_page: a };
      e.length && (u.source_value = e);
      const d = await n(u);
      return (Array.isArray(d == null ? void 0 : d.data) ? d.data : Array.isArray(d) ? d : ((l = d == null ? void 0 : d.data) == null ? void 0 : l.products) ?? []).map(ut).filter((y) => y.name).slice(0, a);
    } catch {
      return [];
    }
  })()), D.get(i);
}
async function tt(t, e = "best_selling", a = 12) {
  const i = _t(t);
  if (i.length) return { items: (await At(i)).slice(0, a), auto: !1 };
  let r = await Z(e, [], a);
  return !r.length && e !== "latest" && (r = await Z("latest", [], a)), { items: r, auto: !0 };
}
const W = (t) => {
  var e, a;
  try {
    const i = (a = (e = k()) == null ? void 0 : e.money) == null ? void 0 : a.call(e, t);
    if (i) return String(i);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${v("ر.س", "SAR")}`;
};
async function Ct(t, e = 1, a) {
  var i, r, n;
  await O();
  try {
    return await ((n = (r = (i = k()) == null ? void 0 : i.cart) == null ? void 0 : r.addItem) == null ? void 0 : n.call(r, a ? { id: t, quantity: e, notes: a } : { id: t, quantity: e })), !0;
  } catch {
    return !1;
  }
}
function St(t, e = !0) {
  var a, i, r;
  try {
    (r = e ? (a = k()) == null ? void 0 : a.success : (i = k()) == null ? void 0 : i.error) == null || r(t);
  } catch {
  }
}
async function jt() {
  var t, e, a, i, r, n, c, s;
  await O();
  try {
    const o = await ((c = ((e = (t = k()) == null ? void 0 : t.cart) == null ? void 0 : e.details) ?? ((r = (i = (a = k()) == null ? void 0 : a.cart) == null ? void 0 : i.api) == null ? void 0 : r.details)) == null ? void 0 : c.call((n = k()) == null ? void 0 : n.cart, null)), l = ((s = o == null ? void 0 : o.data) == null ? void 0 : s.cart) ?? (o == null ? void 0 : o.data) ?? o;
    if (!l) return null;
    const u = Array.isArray(l.items) ? l.items : [];
    return { total: $(l.sub_total ?? l.total), count: u.reduce((d, h) => d + $(h.quantity || 1), 0), ids: u.map((d) => Number(d.product_id ?? d.id)) };
  } catch {
    return null;
  }
}
const Dt = (t, e) => {
  var a, i, r;
  try {
    (r = (i = (a = k()) == null ? void 0 : a.event) == null ? void 0 : i.on) == null || r.call(i, t, e);
  } catch {
  }
}, et = () => String(dt("store.name") ?? ""), Ft = () => String(dt("user.first_name") ?? "").trim(), R = "tw_smart_mem_v1", at = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function j() {
  try {
    return { ...at(), ...JSON.parse(localStorage.getItem(R) || "{}") };
  } catch {
    return at();
  }
}
function Nt(t) {
  try {
    localStorage.setItem(R, JSON.stringify(t));
  } catch {
  }
}
function P(t) {
  const e = j();
  return t(e), Nt(e), e;
}
function zt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(R), sessionStorage.setItem(R, "1");
  } catch {
  }
  return t ? P((e) => {
    e.visits += 1, e.last = Date.now();
  }) : j();
}
const L = (t, e = 1) => P((a) => {
  a.seen[t.id] = (a.seen[t.id] || 0) + e, a.prices = [...a.prices.slice(-29), t.price], t.category && (a.tags[t.category] = (a.tags[t.category] || 0) + e);
});
function Et() {
  const t = [...j().prices].sort((e, a) => e - a);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function It(t, e = j()) {
  let a = (e.seen[t.id] || 0) * 2 + (e.carted.includes(t.id) ? 4 : 0) + (t.category && e.tags[t.category] || 0);
  const i = Et();
  return i && (a += Math.max(0, 2 - Math.abs(t.price - i) / i * 2)), a;
}
const Tt = (t, e = !0) => {
  if (!e) return t;
  const a = j();
  return t.map((i, r) => ({ p: i, i: r, s: It(i, a) })).sort((i, r) => r.s - i.s || i.i - r.i).map((i) => i.p);
};
let rt = !1;
function Rt() {
  rt || (rt = !0, Dt("cart::item.added", (t) => {
    var a;
    const e = Number(((a = t == null ? void 0 : t.data) == null ? void 0 : a.product_id) ?? 0);
    e && P((i) => {
      i.carted.includes(e) || (i.carted = [...i.carted.slice(-40), e]);
    });
  }));
}
const Gt = [
  [/snap/, "snapchat"],
  [/tiktok/, "tiktok"],
  [/insta/, "instagram"],
  [/(facebook|fb\.|^fb$|meta)/, "facebook"],
  [/(google|gclid|bing|yahoo|duckduckgo)/, "google"],
  [/(^x$|twitter|t\.co$|x\.com)/, "x"],
  [/(whatsapp|wa\.me)/, "whatsapp"],
  [/(youtube|youtu\.be)/, "youtube"],
  [/(mail|newsletter|klaviyo)/, "email"]
];
function Ot() {
  const t = new URLSearchParams(location.search);
  let e = (t.get("utm_source") || t.get("source") || t.get("ref") || "").toLowerCase();
  e || (t.get("ScCid") || t.get("sccid") ? e = "snapchat" : t.get("ttclid") ? e = "tiktok" : t.get("gclid") ? e = "google" : t.get("fbclid") ? e = "facebook" : t.get("twclid") && (e = "x"));
  const a = navigator.userAgent;
  if (e || (/Snapchat/i.test(a) ? e = "snapchat" : /musical_ly|TikTok|BytedanceWebview/i.test(a) ? e = "tiktok" : /Instagram/i.test(a) ? e = "instagram" : /FBAN|FBAV/i.test(a) ? e = "facebook" : /Twitter/i.test(a) && (e = "x")), !e && document.referrer)
    try {
      const r = new URL(document.referrer).hostname;
      r !== location.hostname && (e = r);
    } catch {
    }
  const i = Gt.find(([r]) => r.test(e));
  return { src: e ? i ? i[1] : "other" : "direct", raw: e, campaign: (t.get("utm_campaign") || "").toLowerCase() };
}
function Pt(t = 7) {
  const e = Ot(), a = j(), i = Date.now() - (a.last || 0) > t * 864e5;
  e.src !== "direct" && P((n) => {
    n.srcLast = e.src, (!n.srcFirst || i) && (n.srcFirst = e.src);
  });
  const r = t > 0 && !i ? a.srcLast : "";
  return { ...e, src: e.src !== "direct" ? e.src : r || "direct", first: a.srcFirst || e.src };
}
const ft = () => {
  const t = innerWidth, e = navigator.userAgent;
  return /iPad|Tablet/i.test(e) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(e) || t < 700 ? "mobile" : "desktop";
}, Mt = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "other", Bt = (t = /* @__PURE__ */ new Date()) => {
  const e = t.getHours();
  return e >= 5 && e < 11 ? "morning" : e >= 11 && e < 15 ? "noon" : e >= 15 && e < 19 ? "evening" : e >= 19 ? "night" : "late";
}, Lt = (t = 4) => {
  const e = j().visits;
  return e <= 1 ? "new" : e >= t ? "loyal" : "returning";
}, Wt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
}, qt = () => {
  const t = new URLSearchParams(location.search).get("tw_date"), e = t ? /* @__PURE__ */ new Date(t + "T12:00:00") : null;
  return e && !isNaN(+e) ? e : /* @__PURE__ */ new Date();
};
var Yt = Object.defineProperty, Ht = (t, e, a, i) => {
  for (var r = void 0, n = t.length - 1, c; n >= 0; n--)
    (c = t[n]) && (r = c(e, a, r) || r);
  return r && Yt(e, a, r), r;
};
const Ut = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, it = /* @__PURE__ */ new Set();
function Jt(t) {
  const e = Ut[t];
  if (!e || it.has(e)) return e;
  it.add(e);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), e;
}
const Kt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, Xt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], q = class q extends wt {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), Rt(), zt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((e) => {
      var a;
      e.some((i) => i.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this.io) == null || e.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const e = this.c, a = ft();
    return !!(g(e.s_hide_mobile) && a === "mobile" || g(e.s_hide_desktop) && a !== "mobile");
  }
  vars(e = "") {
    const a = this.c, i = [], r = (c, s) => {
      s !== "" && s != null && i.push(`${c}:${s}`);
    };
    g(a.s_custom_colors) && (r("--a", a.s_accent || ""), r("--a2", a.s_accent2 || ""), r("--bgc", a.s_bg || ""), r("--fgc", a.s_text || ""), r("--cardc", a.s_card || "")), r("--r", `${b(a.s_radius, 22)}px`), r("--gap", `${b(a.s_gap, 18)}px`), r("--ts", `${b(a.s_title_size, 38)}px`), r("--fs", `${b(a.s_text_size, 16)}px`), r("--pt", `${b(a.s_pad_top, 56)}px`), r("--pb", `${b(a.s_pad_bottom, 56)}px`), r("--maxw", Kt[m(a.s_width, "normal")] ?? "1240px"), r("--sh", Xt[Math.max(0, Math.min(5, b(a.s_shadow, 2)))]), r("--ms", `${b(a.s_anim_ms, 700)}ms`), r("--ov", String(b(a.s_overlay, 45) / 100)), a.s_bg_image && r("--bgimg", `url("${String(a.s_bg_image)}")`);
    const n = Jt(m(a.s_font, "inherit"));
    return n && r("font-family", `'${n}', inherit`), i.join(";") + (e ? ";" + e : "");
  }
  cls() {
    const e = this.c;
    return [
      "sec",
      `th-${m(e.s_theme, "auto")}`,
      `al-${m(e.s_align, "start")}`,
      `an-${m(e.s_anim, "rise")}`,
      `pt-${m(e.s_pattern, "none")}`,
      `bs-${m(e.s_btn_style, "pill")}`,
      g(e.s_border) ? "bordered" : "",
      g(e.s_stagger, !0) ? "stagger" : "",
      e.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(e, a = {}, i = "", r = "", n = !0) {
    if (this.hiddenNow()) return V;
    const c = this.c, s = w(c.eyebrow, a.eyebrow ?? ""), o = w(c.title, a.title ?? ""), l = w(c.subtitle, a.sub ?? ""), u = n && g(c.s_show_head, !0) && (s || o || l);
    return f`<section class="${this.cls()} ${i}" style=${this.vars(r)} id=${String(c.s_anchor || "") || V}>
      <div class="wrap">${u ? f`<header class="head">${s ? f`<span class="eyebrow">${s}</span>` : ""}${o ? f`<h2 class="title">${o}</h2>` : ""}${l ? f`<p class="sub">${l}</p>` : ""}</header>` : ""}
      ${e}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(e) {
    const a = e.filter(Boolean);
    return !a.length || !Wt() || !g(this.c.s_hints, !0) ? "" : f`<aside class="hints" role="note"><b>💡 ${v("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((i) => f`<li>${i}</li>`)}</ul></aside>`;
  }
  card(e, a = {}) {
    var i;
    return f`<article class="pc ${e.available ? "" : "oos"}">
      <a class="ph" href=${e.url} @click=${() => L(e)}><img src=${e.image} alt=${e.name} loading="lazy" />${(i = a.badges) != null && i.length ? f`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${e.url} @click=${() => L(e)}>${e.name}</a>
        <div class="pr"><b>${W(e.price)}</b>${e.regular > e.price ? f`<s>${W(e.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && e.rating > 0 ? f`<div class="rt">★ ${e.rating.toFixed(1)}${e.ratingCount ? f` <small>(${e.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? f`<button class="btn sm" ?disabled=${!e.available} @click=${() => this.add(e)}>${e.available ? v("أضف للسلة", "Add to cart") : v("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(e, a = 1, i) {
    L(e, 3), await Ct(e.id, a, i) ? St(v("تمت الإضافة للسلة", "Added to cart")) : location.href = e.url;
  }
};
q.base = st`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let z = q;
Ht([
  vt({ type: Object })
], z.prototype, "config");
const N = {
  ramadan: { ar: "رمضان", en: "Ramadan", emoji: "🌙", pal: ["#0f2a3f", "#d9b25f", "#f7efd9"], pri: 9 },
  eid_fitr: { ar: "عيد الفطر", en: "Eid al-Fitr", emoji: "🎉", pal: ["#3b1f5e", "#f2c14e", "#fff6e0"], pri: 10 },
  hajj: { ar: "عشر ذي الحجة", en: "First ten of Dhul-Hijjah", emoji: "🕋", pal: ["#1d2b24", "#c9a45c", "#f4efe2"], pri: 6 },
  arafah: { ar: "يوم عرفة", en: "Day of Arafah", emoji: "🤲", pal: ["#1d2b24", "#e7c873", "#f6f1e2"], pri: 8 },
  eid_adha: { ar: "عيد الأضحى", en: "Eid al-Adha", emoji: "🐑", pal: ["#14361f", "#e2b857", "#fbf5e4"], pri: 10 },
  hijri_new_year: { ar: "رأس السنة الهجرية", en: "Hijri New Year", emoji: "✨", pal: ["#1c1c2e", "#b9a26a", "#f3eee0"], pri: 4 },
  founding: { ar: "يوم التأسيس", en: "Founding Day", emoji: "🏰", pal: ["#4a2c17", "#c8a165", "#f7ecd9"], pri: 8 },
  national: { ar: "اليوم الوطني", en: "Saudi National Day", emoji: "🇸🇦", pal: ["#0b5d3b", "#ffffff", "#e8f5ee"], pri: 9 },
  white_friday: { ar: "الجمعة البيضاء", en: "White Friday", emoji: "🏷️", pal: ["#0d0d0f", "#ffffff", "#f2f2f2"], pri: 9 },
  payday: { ar: "موسم الرواتب", en: "Payday", emoji: "💸", pal: ["#103b2c", "#3ddc97", "#ecfff6"], pri: 5 },
  citizen: { ar: "حساب المواطن", en: "Citizen Account day", emoji: "🏦", pal: ["#0e3a4a", "#58c4dd", "#eaf8fc"], pri: 3 },
  mothers: { ar: "يوم الأم", en: "Mother's Day", emoji: "💐", pal: ["#5a1f3a", "#f2a7c3", "#fff0f6"], pri: 6 },
  back_to_school: { ar: "العودة للمدارس", en: "Back to school", emoji: "🎒", pal: ["#1e2f6b", "#ffcc33", "#eef2ff"], pri: 6 },
  summer: { ar: "الصيف", en: "Summer", emoji: "☀️", pal: ["#0f4c5c", "#ffb703", "#fff8e6"], pri: 1 },
  winter: { ar: "الشتاء", en: "Winter", emoji: "❄️", pal: ["#1b263b", "#9ad1ff", "#eef6ff"], pri: 1 }
}, E = 864e5, _ = (t, e, a) => new Date(t, e - 1, a, 0, 0, 0), A = (t, e) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + e);
let nt = null;
function Vt(t) {
  try {
    nt ?? (nt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }));
    const e = Object.fromEntries(nt.formatToParts(t).map((a) => [a.type, a.value]));
    return { y: parseInt(e.year), m: parseInt(e.month), d: parseInt(e.day) };
  } catch {
    return { y: 0, m: 0, d: 0 };
  }
}
function Qt(t, e, a, i) {
  const r = [];
  for (let n = 0; n <= i; n++) {
    const c = A(a, n), s = Vt(c);
    s.m === t && s.d === e && (r.push(c), n += 300);
  }
  return r;
}
function Zt(t) {
  const e = _(t, 11, 30);
  for (; e.getDay() !== 5; ) e.setDate(e.getDate() - 1);
  return e;
}
function te(t, e, a = 27, i = "before") {
  const r = _(t, e, Math.min(a, new Date(t, e, 0).getDate()));
  if (i !== "none") for (; r.getDay() === 5 || r.getDay() === 6; ) r.setDate(r.getDate() + (i === "before" ? -1 : 1));
  return r;
}
function ee(t, e = {}) {
  const a = A(t, -40), i = 440, r = [], n = (o, l, u, d) => Qt(l, u, a, i).forEach((h) => r.push({ id: o, start: h, end: A(h, d) }));
  n("ramadan", 9, 1, 29), n("eid_fitr", 10, 1, 3), n("hajj", 12, 1, 7), n("arafah", 12, 9, 0), n("eid_adha", 12, 10, 3), n("hijri_new_year", 1, 1, 0);
  for (const o of [t.getFullYear() - 1, t.getFullYear(), t.getFullYear() + 1]) {
    r.push({ id: "founding", start: _(o, 2, 22), end: _(o, 2, 22) }), r.push({ id: "national", start: _(o, 9, 23), end: _(o, 9, 23) }), r.push({ id: "mothers", start: _(o, 3, 21), end: _(o, 3, 21) });
    const l = Zt(o);
    r.push({ id: "white_friday", start: A(l, -(e.whiteFridayDays ?? 7)), end: A(l, 3) }), r.push({ id: "summer", start: _(o, 6, 15), end: _(o, 8, 31) }), r.push({ id: "winter", start: _(o, 12, 1), end: _(o + 1, 2, 28) });
    for (let u = 1; u <= 12; u++) {
      const d = te(o, u, e.payDay ?? 27, e.payShift ?? "before");
      r.push({ id: "payday", start: d, end: A(d, 3) });
      const h = _(o, u, 10);
      r.push({ id: "citizen", start: h, end: A(h, 1) });
    }
  }
  if (e.school) {
    const o = /* @__PURE__ */ new Date(e.school + "T00:00:00");
    isNaN(+o) || r.push({ id: "back_to_school", start: A(o, -14), end: o });
  }
  for (const o of r.filter((l) => l.id === "ramadan")) {
    const l = r.find((u) => u.id === "eid_fitr" && +u.start > +o.start && +u.start - +o.start < 32 * E);
    l && (o.end = A(l.start, -1));
  }
  const c = +a, s = +a + i * E;
  return r.filter((o) => +o.end >= c && +o.start <= s).sort((o, l) => +o.start - +l.start);
}
const ot = (t) => +t + E - 1;
function ae(t, e, a = {}) {
  const i = ee(t, a).filter((s) => !0), r = +t, n = i.filter((s) => r >= +s.start && r <= ot(s.end)).sort((s, o) => N[o.id].pri - N[s.id].pri), c = i.filter((s) => +s.start > r);
  return {
    active: n,
    next: c,
    phase: (s) => r < +s.start ? "soon" : ot(s.end) - r < 2 * E && +s.end > +s.start ? "last" : "on",
    dayOf: (s) => Math.floor((r - +s.start) / E) + 1
  };
}
var re = Object.defineProperty, M = (t, e, a, i) => {
  for (var r = void 0, n = t.length - 1, c; n >= 0; n--)
    (c = t[n]) && (r = c(e, a, r) || r);
  return r && re(e, a, r), r;
};
const ie = {
  snapchat: ["👻 أهلاً بمتابعي سناب", "اللي شفته في سناب… صار بين يديك", "اختيارات متابعينا جاهزة للطلب بخطوة وحدة", "👻 Hello Snapchat friends", "What you saw on Snap is one tap away", "Our followers’ picks, ready to order"],
  tiktok: ["🎵 جاي من تيك توك؟", "الترند اللي شفته… موجود هنا", "شوف القطع اللي يتكلمون عنها واطلبها قبل تخلص", "🎵 Came from TikTok?", "The trend you saw is right here", "See the pieces everyone talks about"],
  instagram: ["📸 من إنستقرام لك", "الإطلالة اللي عجبتك بانتظارك", "نفس القطع اللي شفتها في الصور، بجودة تشوفها بعينك", "📸 From Instagram to you", "The look you loved is waiting", "The same pieces from our posts"],
  google: ["🔍 وصلت للمكان الصح", "اللي تبحث عنه… لقيته", "تصفّح اختياراتنا وقارن براحتك", "🔍 You found the right place", "What you searched for, found", "Browse and compare at your pace"],
  x: ["أهلاً بمتابعينا في إكس", "من التغريدة إلى بابك", "اطلب اللي شفته عندنا بخطوات بسيطة", "Hello from X", "From the post to your door", "Order what you saw in a few steps"],
  whatsapp: ["💬 وصلك الرابط من واتساب؟", "حياك، هذي اختياراتنا لك", "تصفّح بهدوء، ولو احتجت شي كلّمنا", "💬 Got our link on WhatsApp?", "Welcome, here are our picks", "Browse calmly and message us anytime"],
  facebook: ["أهلاً بمتابعي فيسبوك", "اللي شفته في الإعلان موجود هنا", "اطلبه الحين بخطوات بسيطة", "Hello Facebook friends", "What you saw in the ad is here", "Order it now in a few steps"],
  youtube: ["▶️ جاي من يوتيوب؟", "شفته في الفيديو… جربه بنفسك", "كل المنتجات اللي ظهرت بين يديك", "▶️ From YouTube?", "Saw it in the video? Try it yourself", "Everything from the video, here"],
  email: ["📩 أهلاً بمشتركينا", "جديدنا وصلك أول", "اختيارات خاصة لمشتركي النشرة", "📩 Hello subscribers", "Our latest, first for you", "Picks for our newsletter readers"]
}, T = { morning: ["صباح الخير ☀️", "Good morning ☀️"], noon: ["يومك سعيد 🌤️", "Good afternoon 🌤️"], evening: ["مساء الخير 🌇", "Good evening 🌇"], night: ["مساء النور 🌙", "Good evening 🌙"], late: ["سهرانين؟ 🌌", "Up late? 🌌"] }, ne = {
  ramadan: ["رمضان كريم", "تجهيزات رمضان كلها في مكان واحد", "Ramadan Kareem", "Everything for Ramadan in one place"],
  eid_fitr: ["عيدكم مبارك", "كمّل فرحة العيد بإطلالة تليق", "Eid Mubarak", "Complete your Eid with the perfect look"],
  eid_adha: ["عيد أضحى مبارك", "أجمل ما يليق بأيام العيد", "Eid al-Adha Mubarak", "The finest for the Eid days"],
  national: ["اليوم الوطني 🇸🇦", "فخرنا أخضر… واختياراتنا كذلك", "Saudi National Day 🇸🇦", "Proud and green, like our picks"],
  founding: ["يوم التأسيس", "من إرثنا… لأيامنا", "Founding Day", "From our heritage to today"],
  white_friday: ["الجمعة البيضاء", "أقوى العروض بدأت", "White Friday", "The biggest deals are on"],
  payday: ["نزل الراتب؟ 🎉", "وقت تدلّل نفسك", "Payday 🎉", "Time to treat yourself"]
}, oe = { snapchat: ["سناب شات", "Snapchat"], tiktok: ["تيك توك", "TikTok"], instagram: ["إنستقرام", "Instagram"], google: ["قوقل", "Google"], x: ["إكس", "X"], whatsapp: ["واتساب", "WhatsApp"], facebook: ["فيسبوك", "Facebook"], youtube: ["يوتيوب", "YouTube"], email: ["البريد", "Email"], direct: ["زيارة مباشرة", "Direct visit"], other: ["رابط خارجي", "External link"] }, Y = class Y extends z {
  constructor() {
    super(...arguments), this.prods = [], this.typed = 0, this.hasCart = !1, this.copied = !1, this.timer = 0;
  }
  willUpdate(e) {
    e.has("config") && (g(this.c.show_products, !0) ? tt(this.c.products, m(this.c.auto_source, "best_selling"), b(this.c.limit, 3)).then((a) => {
      this.prods = Tt(a.items.filter((i) => !g(this.c.hide_oos, !0) || i.available), g(this.c.personalize, !0));
    }) : tt(this.c.products, m(this.c.auto_source, "best_selling"), 1).then((a) => {
      this.prods = a.items;
    }), jt().then((a) => {
      this.hasCart = !!a && a.count > 0;
    }), this.typed = 0, clearInterval(this.timer), g(this.c.typewriter, !0) && !matchMedia("(prefers-reduced-motion: reduce)").matches ? this.timer = window.setInterval(() => {
      this.typed++, this.typed > 200 && clearInterval(this.timer);
    }, 45) : this.typed = 999);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  /** Which merchant variant fits this visitor best (every rule it sets must match; more matched rules + priority wins). */
  pick(e) {
    let a = null, i = -1;
    for (const r of Q(this.c.variants)) {
      let n = 0, c = !0;
      const s = (p, C) => {
        p && p !== "any" && (C ? n += 10 : c = !1);
      }, o = m(r.src, "any"), l = w(r.src_custom).toLowerCase();
      s(o, o === e.src), l && (e.raw.includes(l) || e.campaign.includes(l) ? n += 12 : c = !1);
      const u = m(r.device, "any");
      s(u, u === e.dev || u === e.os);
      const d = m(r.time, "any");
      s(d, d === e.dp);
      const h = m(r.season, "any");
      s(h, e.season.includes(h));
      const y = m(r.visitor, "any");
      s(y, y === e.vis || y === "cart" && this.hasCart), c && n + b(r.priority, 0) > i && (i = n + b(r.priority, 0), a = r);
    }
    return a;
  }
  render() {
    var J, K, X;
    const e = this.c, a = lt(), i = Pt(b(e.sticky_days, 7)), r = ft(), n = Bt(), c = Lt(), o = ae(qt(), null, {}).active.map((x) => x.id), l = this.pick({ src: i.src, raw: i.raw, campaign: i.campaign, dev: r, os: Mt(), dp: n, season: o, vis: c }) ?? {}, u = m(e.smart_mode, "full"), d = Ft(), h = [];
    let y = w(l.eyebrow) || w(e.eyebrow), p = w(l.title) || w(e.title), C = w(l.subtitle) || w(e.subtitle);
    if (!Object.keys(l).length && u !== "off") {
      const x = o.map((xt) => ne[xt]).find(Boolean), I = ie[i.src], yt = d ? a ? `${T[n][1].replace(/ .+$/, "")} ${d}` : `${T[n][0].split(" ")[0]} ${T[n][0].split(" ")[1]} يا ${d}` : T[n][a ? 1 : 0];
      u === "full" && x && g(e.auto_season, !0) ? (y = `${N[o[0]].emoji} ${x[a ? 2 : 0]}`, p = p && !g(e.override_title, !0) ? p : x[a ? 3 : 1]) : u === "full" && I ? (y = I[a ? 3 : 0], (g(e.override_title, !0) || !p) && (p = I[a ? 4 : 1], C = I[a ? 5 : 2])) : u === "full" && c !== "new" && !p && (p = a ? `Welcome back${d ? ", " + d : ""}` : `حياك من جديد${d ? " يا " + d : ""}`), y || (y = c === "new" ? a ? `Welcome to ${et() || "our store"}` : `أهلاً بك في ${et() || "متجرنا"}` : yt);
    }
    p || (p = a ? "Picked for you, today" : "اختيارات تليق بك… اليوم"), i.src !== "direct" && h.push((a ? "Visiting from " : "قادم من ") + (((J = oe[i.src]) == null ? void 0 : J[a ? 1 : 0]) ?? i.raw)), o[0] && h.push(N[o[0]].emoji + " " + N[o[0]][a ? "en" : "ar"]), h.push(r === "mobile" ? v("📱 جوال", "📱 Mobile") : v("🖥️ كمبيوتر", "🖥️ Desktop")), c !== "new" && h.push(v("زيارة عائدة", "Returning visit"));
    const H = String(r === "mobile" && (l.image_m || e.image_m) || l.image || e.image || ((K = this.prods[0]) == null ? void 0 : K.image) || ""), ht = w(l.button) || w(e.button, v("تسوّق الآن", "Shop now")), pt = String(l.link || e.link || ((X = this.prods[0]) == null ? void 0 : X.url) || "/"), U = w(l.button2) || w(e.button2), gt = String(l.link2 || e.link2 || ""), B = String(l.coupon || e.coupon || ""), mt = m(e.layout, "overlay"), bt = this.typed >= p.length ? p : p.slice(0, this.typed);
    return this.shell(f`
      ${this.hints([
      !Q(e.variants).length && v("لم تضف نسخاً مخصصة بعد؛ العنصر يعمل الآن بنصوص ذكية تلقائية لكل مصدر وموسم. أضف «نسخة» لتتحكم بها.", "No variants yet: smart built-in copy is used for each source and season."),
      !e.image && v("لا توجد صورة؛ نستخدم صورة أول منتج من متجرك تلقائياً.", "No image set: the first store product image is used."),
      v("جرّب الآن: أضف ?utm_source=snapchat أو ?tw_date=2027-02-10 لرابط المعاينة.", "Try ?utm_source=snapchat or ?tw_date=2027-02-10 on the preview URL.")
    ])}
      <div class="hero" style=${`--h:${b(e.height, 78)}vh;--ov2:${b(e.overlay, 50) / 100};--ts2:${b(e.headline_size, 60)}px;`}>
        ${H ? f`<div class="media"><img src=${H} alt="" fetchpriority="high" /></div>` : ""}
        <div class="txt">
          ${y ? f`<span class="eb">${y}</span>` : ""}
          <h1>${bt}${this.typed < p.length ? f`<span class="cur"></span>` : ""}</h1>
          ${C ? f`<p class="lead">${C}</p>` : ""}
          ${B && g(e.show_coupon, !0) ? f`<button class="cp" @click=${() => {
      var x;
      (x = navigator.clipboard) == null || x.writeText(B), this.copied = !0, setTimeout(() => this.copied = !1, 1800);
    }}>${v("كود الخصم", "Code")} <code>${B}</code><span>${this.copied ? v("تم النسخ ✓", "Copied ✓") : v("انسخ", "Copy")}</span></button>` : ""}
          <div class="cta"><a class="btn" href=${pt}>${ht}</a>${U ? f`<a class="btn ghost" href=${gt || "#"}>${U}</a>` : ""}</div>
          ${g(e.show_products, !0) && this.prods.length ? f`<div class="mini">${this.prods.slice(0, b(e.limit, 3)).map((x) => f`<a href=${x.url}><img src=${x.image} alt="" /><div><span>${x.name}</span><b>${W(x.price)}</b></div></a>`)}</div>` : ""}
          ${g(e.show_reason, !1) ? f`<div class="why">${h.map((x) => f`<i>${x}</i>`)}</div>` : ""}
        </div>
      </div>`, { eyebrow: "", title: "", sub: "" }, `lay-${mt} ${g(e.kenburns, !0) ? "kb" : ""} ${m(e.s_width, "normal") === "full" ? "full" : ""}`, `--dir:${document.documentElement.dir === "ltr" ? "90deg" : "270deg"}`, !1);
  }
};
Y.styles = [z.base, st`
    .hero { position: relative; min-height: var(--h, 78vh); display: grid; align-items: center; border-radius: var(--r); overflow: hidden; background: var(--CARD); box-shadow: var(--sh); }
    .full .hero { border-radius: 0; }
    .media { position: absolute; inset: 0; } .media img { width: 100%; height: 100%; object-fit: cover; }
    .kb .media img { animation: kb 18s ease-in-out infinite alternate; } @keyframes kb { to { transform: scale(1.12) translate(-2%, -1%); } }
    .lay-overlay .media::after, .lay-center .media::after { content: ''; position: absolute; inset: 0; background: linear-gradient(var(--dir, 270deg), rgba(0,0,0,var(--ov2)) 0, rgba(0,0,0,calc(var(--ov2) * .25)) 70%); }
    .lay-center .media::after { background: rgba(0,0,0,var(--ov2)); }
    .txt { position: relative; z-index: 1; padding: clamp(24px, 5vw, 72px); max-width: 680px; display: grid; gap: 14px; }
    .lay-overlay .txt, .lay-center .txt { color: #fff; } .lay-center .txt { margin: 0 auto; text-align: center; justify-items: center; }
    .lay-split .hero { grid-template-columns: 1.05fr 1fr; } .lay-split .media { position: relative; inset: auto; height: 100%; min-height: 360px; }
    .lay-split .media img { border-radius: var(--r); } .lay-split .hero { padding: 14px; gap: 10px; }
    @media (max-width: 860px) { .lay-split .hero { grid-template-columns: 1fr; } .lay-split .media { order: -1; min-height: 260px; } .txt { padding: 22px; } }
    .eb { display: inline-flex; width: fit-content; gap: 8px; align-items: center; font-weight: 700; font-size: 13px; padding: 7px 14px; border-radius: 999px; background: color-mix(in srgb, var(--A) 85%, transparent); color: #fff; backdrop-filter: blur(6px); }
    h1 { margin: 0; font-size: clamp(30px, 5vw, var(--ts2, 60px)); line-height: 1.15; font-weight: 800; letter-spacing: -.01em; }
    h1 .cur { display: inline-block; width: 3px; height: .9em; background: currentColor; margin-inline-start: 4px; vertical-align: -.1em; animation: bl 1s steps(1) infinite; } @keyframes bl { 50% { opacity: 0; } }
    .lead { margin: 0; font-size: clamp(15px, 1.7vw, 19px); line-height: 1.8; opacity: .88; }
    .cta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 6px; } .lay-center .cta { justify-content: center; }
    .lay-overlay .btn.ghost, .lay-center .btn.ghost { color: #fff; }
    .cp { display: inline-flex; gap: 10px; align-items: center; width: fit-content; padding: 8px 8px 8px 14px; border: 1.5px dashed currentColor; border-radius: 14px; font-size: 14px; cursor: pointer; background: transparent; color: inherit; font: inherit; }
    .cp code { font-weight: 800; letter-spacing: .12em; direction: ltr; } .cp span { background: var(--A); color: #fff; border-radius: 9px; padding: 5px 10px; font-size: 12px; }
    .why { display: flex; flex-wrap: wrap; gap: 6px; font-size: 12px; opacity: .85; } .why i { font-style: normal; padding: 4px 10px; border-radius: 999px; background: rgba(127,127,127,.18); }
    .mini { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; } .lay-center .mini { justify-content: center; }
    .mini a { display: flex; gap: 10px; align-items: center; padding: 6px 12px 6px 6px; border-radius: 16px; background: rgba(255,255,255,.92); color: #111; text-decoration: none; font-size: 13px; max-width: 240px; box-shadow: 0 10px 24px -14px #0008; transition: transform .25s; }
    .mini a:hover { transform: translateY(-3px); } .mini img { width: 44px; height: 44px; object-fit: cover; border-radius: 11px; } .mini b { display: block; color: var(--A); font-size: 12px; }
    .mini span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 160px; display: block; }
  `];
let S = Y;
M([
  G()
], S.prototype, "prods");
M([
  G()
], S.prototype, "typed");
M([
  G()
], S.prototype, "hasCart");
M([
  G()
], S.prototype, "copied");
typeof S < "u" && S.registerSallaComponent("salla-baseera-hero");
export {
  S as default
};
