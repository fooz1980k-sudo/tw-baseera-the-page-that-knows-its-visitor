import { LitElement as Q, nothing as L, html as c, css as W } from "lit";
import { property as Z, state as q } from "lit/decorators.js";
const x = () => window.salla ?? window.Salla, j = async () => {
  var t, e;
  try {
    await ((e = (t = x()) == null ? void 0 : t.onReady) == null ? void 0 : e.call(t));
  } catch {
  }
}, H = () => {
  var t, e, r, a, n;
  try {
    const i = ((e = (t = x()) == null ? void 0 : t.lang) == null ? void 0 : e.locale) ?? ((n = (a = (r = x()) == null ? void 0 : r.config) == null ? void 0 : a.get) == null ? void 0 : n.call(a, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, tt = () => H() === "en", f = (t, e) => tt() ? e : t, S = (t, e = "") => {
  if (t == null) return e;
  if (typeof t == "string") {
    const r = t.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return S(JSON.parse(r), e);
      } catch {
      }
    return r || e;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const r = t, a = r[H()] ?? r.ar ?? r.en ?? Object.values(r).find((n) => typeof n == "string" && n);
    return typeof a == "string" && a.trim() ? a : e;
  }
  return e;
}, d = (t, e = "") => {
  const r = Array.isArray(t) ? t[0] : t, a = typeof r == "object" && r ? r.value : r;
  return a == null || a === "" ? e : String(a);
}, m = (t, e = 0) => {
  const r = Number(t);
  return t === "" || t == null || !Number.isFinite(r) ? e : r;
}, u = (t, e = !1) => t == null || t === "" ? e : t === !0 || t === "true" || t === 1 || t === "1", R = (t) => Array.isArray(t) ? t : [], v = (t) => {
  const e = typeof t == "object" && t ? t.amount : t, r = Number(e);
  return Number.isFinite(r) ? r : 0;
}, et = (t) => {
  if (!t) return null;
  const e = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(e) && e > Date.now() ? e : null;
};
function J(t) {
  var s, h, g, p, b, l, w, C, _;
  const e = v(t == null ? void 0 : t.sale_price), r = v((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), a = e && e < r ? e : v(t == null ? void 0 : t.price) || r, n = Math.max(v(t == null ? void 0 : t.regular_price), v(t == null ? void 0 : t.price), a), i = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map(($) => String(($ == null ? void 0 : $.url) ?? $ ?? "")).filter(Boolean), o = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((s = t == null ? void 0 : t.image) == null ? void 0 : s.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? i[0] ?? ""),
    images: i,
    price: a,
    regular: n,
    discount: n > a ? Math.round((1 - a / n) * 100) : 0,
    rating: v(((h = t == null ? void 0 : t.rating) == null ? void 0 : h.stars) ?? ((g = t == null ? void 0 : t.rating) == null ? void 0 : g.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: v((p = t == null ? void 0 : t.rating) == null ? void 0 : p.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : v(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: o == null || o === "" || !Number.isFinite(Number(o)) ? null : Number(o),
    endsAt: et((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((b = t == null ? void 0 : t.category) == null ? void 0 : b.name) ?? ((w = (l = t == null ? void 0 : t.categories) == null ? void 0 : l[0]) == null ? void 0 : w.name) ?? ""),
    brand: String(((C = t == null ? void 0 : t.brand) == null ? void 0 : C.name) ?? ""),
    promo: String(((_ = t == null ? void 0 : t.promotion) == null ? void 0 : _.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const I = (t) => (Array.isArray(t) ? t : []).map((e) => Number(typeof e == "object" && e ? e.value : e)).filter((e) => Number.isFinite(e) && e > 0), A = /* @__PURE__ */ new Map();
async function rt(t) {
  var a, n, i;
  const e = (a = x()) == null ? void 0 : a.product;
  if (!e) return null;
  const r = e.getDetails ? e.getDetails.bind(e) : (i = (n = e.api) == null ? void 0 : n.getDetails) == null ? void 0 : i.bind(e.api);
  if (!r) return null;
  try {
    const o = await r(t, ["images", "sold_quantity", "category"]), s = J((o == null ? void 0 : o.data) ?? o);
    return s.name ? s : null;
  } catch {
    return null;
  }
}
async function K(t) {
  await j();
  const e = "ids:" + t.join(",");
  return A.has(e) || A.set(e, Promise.all(t.map(rt)).then((r) => r.filter((a) => !!a))), A.get(e);
}
async function M(t, e = [], r = 12) {
  await j();
  const a = `src:${t}:${e.join(",")}:${r}`;
  return A.has(a) || A.set(a, (async () => {
    var o, s, h, g;
    const n = (o = x()) == null ? void 0 : o.product, i = n != null && n.fetch ? n.fetch.bind(n) : (h = (s = n == null ? void 0 : n.api) == null ? void 0 : s.fetch) == null ? void 0 : h.bind(n.api);
    if (!i) return [];
    try {
      const p = { source: t, per_page: r };
      e.length && (p.source_value = e);
      const b = await i(p);
      return (Array.isArray(b == null ? void 0 : b.data) ? b.data : Array.isArray(b) ? b : ((g = b == null ? void 0 : b.data) == null ? void 0 : g.products) ?? []).map(J).filter((w) => w.name).slice(0, r);
    } catch {
      return [];
    }
  })()), A.get(a);
}
async function at(t, e = "best_selling", r = 12) {
  const a = I(t);
  if (a.length) return { items: (await K(a)).slice(0, r), auto: !1 };
  let n = await M(e, [], r);
  return !n.length && e !== "latest" && (n = await M("latest", [], r)), { items: n, auto: !0 };
}
const O = (t) => {
  var e, r;
  try {
    const a = (r = (e = x()) == null ? void 0 : e.money) == null ? void 0 : r.call(e, t);
    if (a) return String(a);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${f("ر.س", "SAR")}`;
};
async function nt(t, e = 1, r) {
  var a, n, i;
  await j();
  try {
    return await ((i = (n = (a = x()) == null ? void 0 : a.cart) == null ? void 0 : n.addItem) == null ? void 0 : i.call(n, r ? { id: t, quantity: e, notes: r } : { id: t, quantity: e })), !0;
  } catch {
    return !1;
  }
}
function it(t, e = !0) {
  var r, a, n;
  try {
    (n = e ? (r = x()) == null ? void 0 : r.success : (a = x()) == null ? void 0 : a.error) == null || n(t);
  } catch {
  }
}
const st = (t, e) => {
  var r, a, n;
  try {
    (n = (a = (r = x()) == null ? void 0 : r.event) == null ? void 0 : a.on) == null || n.call(a, t, e);
  } catch {
  }
}, N = "tw_smart_mem_v1", P = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function y() {
  try {
    return { ...P(), ...JSON.parse(localStorage.getItem(N) || "{}") };
  } catch {
    return P();
  }
}
function ot(t) {
  try {
    localStorage.setItem(N, JSON.stringify(t));
  } catch {
  }
}
function F(t) {
  const e = y();
  return t(e), ot(e), e;
}
function ct() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(N), sessionStorage.setItem(N, "1");
  } catch {
  }
  return t ? F((e) => {
    e.visits += 1, e.last = Date.now();
  }) : y();
}
const D = (t, e = 1) => F((r) => {
  r.seen[t.id] = (r.seen[t.id] || 0) + e, r.prices = [...r.prices.slice(-29), t.price], t.category && (r.tags[t.category] = (r.tags[t.category] || 0) + e);
});
function lt() {
  const t = [...y().prices].sort((e, r) => e - r);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function V(t, e = y()) {
  let r = (e.seen[t.id] || 0) * 2 + (e.carted.includes(t.id) ? 4 : 0) + (t.category && e.tags[t.category] || 0);
  const a = lt();
  return a && (r += Math.max(0, 2 - Math.abs(t.price - a) / a * 2)), r;
}
const dt = (t, e = !0) => {
  if (!e) return t;
  const r = y();
  return t.map((a, n) => ({ p: a, i: n, s: V(a, r) })).sort((a, n) => n.s - a.s || a.i - n.i).map((a) => a.p);
};
let T = !1;
function ut() {
  T || (T = !0, st("cart::item.added", (t) => {
    var r;
    const e = Number(((r = t == null ? void 0 : t.data) == null ? void 0 : r.product_id) ?? 0);
    e && F((a) => {
      a.carted.includes(e) || (a.carted = [...a.carted.slice(-40), e]);
    });
  }));
}
const gt = [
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
function ht() {
  const t = new URLSearchParams(location.search);
  let e = (t.get("utm_source") || t.get("source") || t.get("ref") || "").toLowerCase();
  e || (t.get("ScCid") || t.get("sccid") ? e = "snapchat" : t.get("ttclid") ? e = "tiktok" : t.get("gclid") ? e = "google" : t.get("fbclid") ? e = "facebook" : t.get("twclid") && (e = "x"));
  const r = navigator.userAgent;
  if (e || (/Snapchat/i.test(r) ? e = "snapchat" : /musical_ly|TikTok|BytedanceWebview/i.test(r) ? e = "tiktok" : /Instagram/i.test(r) ? e = "instagram" : /FBAN|FBAV/i.test(r) ? e = "facebook" : /Twitter/i.test(r) && (e = "x")), !e && document.referrer)
    try {
      const n = new URL(document.referrer).hostname;
      n !== location.hostname && (e = n);
    } catch {
    }
  const a = gt.find(([n]) => n.test(e));
  return { src: e ? a ? a[1] : "other" : "direct", raw: e, campaign: (t.get("utm_campaign") || "").toLowerCase() };
}
function ft(t = 7) {
  const e = ht(), r = y(), a = Date.now() - (r.last || 0) > t * 864e5;
  e.src !== "direct" && F((i) => {
    i.srcLast = e.src, (!i.srcFirst || a) && (i.srcFirst = e.src);
  });
  const n = t > 0 && !a ? r.srcLast : "";
  return { ...e, src: e.src !== "direct" ? e.src : n || "direct", first: r.srcFirst || e.src };
}
const X = () => {
  const t = innerWidth, e = navigator.userAgent;
  return /iPad|Tablet/i.test(e) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(e) || t < 700 ? "mobile" : "desktop";
}, bt = (t = /* @__PURE__ */ new Date()) => {
  const e = t.getHours();
  return e >= 5 && e < 11 ? "morning" : e >= 11 && e < 15 ? "noon" : e >= 15 && e < 19 ? "evening" : e >= 19 ? "night" : "late";
}, mt = (t = 4) => {
  const e = y().visits;
  return e <= 1 ? "new" : e >= t ? "loyal" : "returning";
}, pt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var yt = Object.defineProperty, xt = (t, e, r, a) => {
  for (var n = void 0, i = t.length - 1, o; i >= 0; i--)
    (o = t[i]) && (n = o(e, r, n) || n);
  return n && yt(e, r, n), n;
};
const wt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, U = /* @__PURE__ */ new Set();
function vt(t) {
  const e = wt[t];
  if (!e || U.has(e)) return e;
  U.add(e);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), e;
}
const kt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, _t = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], B = class B extends Q {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), ut(), ct();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((e) => {
      var r;
      e.some((a) => a.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this.io) == null || e.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const e = this.c, r = X();
    return !!(u(e.s_hide_mobile) && r === "mobile" || u(e.s_hide_desktop) && r !== "mobile");
  }
  vars(e = "") {
    const r = this.c, a = [], n = (o, s) => {
      s !== "" && s != null && a.push(`${o}:${s}`);
    };
    u(r.s_custom_colors) && (n("--a", r.s_accent || ""), n("--a2", r.s_accent2 || ""), n("--bgc", r.s_bg || ""), n("--fgc", r.s_text || ""), n("--cardc", r.s_card || "")), n("--r", `${m(r.s_radius, 22)}px`), n("--gap", `${m(r.s_gap, 18)}px`), n("--ts", `${m(r.s_title_size, 38)}px`), n("--fs", `${m(r.s_text_size, 16)}px`), n("--pt", `${m(r.s_pad_top, 56)}px`), n("--pb", `${m(r.s_pad_bottom, 56)}px`), n("--maxw", kt[d(r.s_width, "normal")] ?? "1240px"), n("--sh", _t[Math.max(0, Math.min(5, m(r.s_shadow, 2)))]), n("--ms", `${m(r.s_anim_ms, 700)}ms`), n("--ov", String(m(r.s_overlay, 45) / 100)), r.s_bg_image && n("--bgimg", `url("${String(r.s_bg_image)}")`);
    const i = vt(d(r.s_font, "inherit"));
    return i && n("font-family", `'${i}', inherit`), a.join(";") + (e ? ";" + e : "");
  }
  cls() {
    const e = this.c;
    return [
      "sec",
      `th-${d(e.s_theme, "auto")}`,
      `al-${d(e.s_align, "start")}`,
      `an-${d(e.s_anim, "rise")}`,
      `pt-${d(e.s_pattern, "none")}`,
      `bs-${d(e.s_btn_style, "pill")}`,
      u(e.s_border) ? "bordered" : "",
      u(e.s_stagger, !0) ? "stagger" : "",
      e.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(e, r = {}, a = "", n = "", i = !0) {
    if (this.hiddenNow()) return L;
    const o = this.c, s = S(o.eyebrow, r.eyebrow ?? ""), h = S(o.title, r.title ?? ""), g = S(o.subtitle, r.sub ?? ""), p = i && u(o.s_show_head, !0) && (s || h || g);
    return c`<section class="${this.cls()} ${a}" style=${this.vars(n)} id=${String(o.s_anchor || "") || L}>
      <div class="wrap">${p ? c`<header class="head">${s ? c`<span class="eyebrow">${s}</span>` : ""}${h ? c`<h2 class="title">${h}</h2>` : ""}${g ? c`<p class="sub">${g}</p>` : ""}</header>` : ""}
      ${e}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(e) {
    const r = e.filter(Boolean);
    return !r.length || !pt() || !u(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${f("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((a) => c`<li>${a}</li>`)}</ul></aside>`;
  }
  card(e, r = {}) {
    var a;
    return c`<article class="pc ${e.available ? "" : "oos"}">
      <a class="ph" href=${e.url} @click=${() => D(e)}><img src=${e.image} alt=${e.name} loading="lazy" />${(a = r.badges) != null && a.length ? c`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${e.url} @click=${() => D(e)}>${e.name}</a>
        <div class="pr"><b>${O(e.price)}</b>${e.regular > e.price ? c`<s>${O(e.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && e.rating > 0 ? c`<div class="rt">★ ${e.rating.toFixed(1)}${e.ratingCount ? c` <small>(${e.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? c`<button class="btn sm" ?disabled=${!e.available} @click=${() => this.add(e)}>${e.available ? f("أضف للسلة", "Add to cart") : f("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(e, r = 1, a) {
    D(e, 3), await nt(e.id, r, a) ? it(f("تمت الإضافة للسلة", "Added to cart")) : location.href = e.url;
  }
};
B.base = W`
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
let z = B;
xt([
  Z({ type: Object })
], z.prototype, "config");
var $t = Object.defineProperty, G = (t, e, r, a) => {
  for (var n = void 0, i = t.length - 1, o; i >= 0; i--)
    (o = t[i]) && (n = o(e, r, n) || n);
  return n && $t(e, r, n), n;
};
const E = class E extends z {
  constructor() {
    super(...arguments), this.items = null, this.why = "", this.auto = !1, this.tab = 0, this.seq = 0;
  }
  willUpdate(e) {
    e.has("config") && this.load();
  }
  async load() {
    const e = ++this.seq, r = this.c, a = ft(), n = X(), i = bt(), o = mt();
    let s = null, h = -1;
    for (const l of R(r.rules)) {
      let w = 0, C = !0;
      const _ = ($, Y) => {
        $ && $ !== "any" && (Y ? w++ : C = !1);
      };
      _(d(l.src, "any"), d(l.src) === a.src), _(d(l.time, "any"), d(l.time) === i), _(d(l.device, "any"), d(l.device) === n), _(d(l.visitor, "any"), d(l.visitor) === o), C && I(l.products).length && w > h && (h = w, s = l);
    }
    let g, p = !1;
    if (s)
      g = await K(I(s.products)), this.why = S(s.label);
    else {
      const l = await at(r.products, d(r.auto_source, "best_selling"), Math.max(m(r.limit, 8) * 2, 12));
      g = l.items, p = l.auto, this.why = "";
    }
    u(r.hide_oos, !0) && (g = g.filter((l) => l.available));
    const b = u(r.personalize, !0) && Object.keys(y().seen).length > 0;
    g = dt(g, u(r.personalize, !0)).slice(0, m(r.limit, 8)), !this.why && b && (this.why = f("مرتبة حسب اهتمامك", "Ordered by your interests")), e === this.seq && (this.items = g, this.auto = p);
  }
  badges(e) {
    const r = this.c, a = [];
    return u(r.badge_discount, !0) && e.discount >= 5 && a.push(c`<span class="bdg">-${e.discount}%</span>`), u(r.badge_stock, !0) && e.qty != null && e.qty > 0 && e.qty <= m(r.low_stock, 5) && a.push(c`<span class="bdg warn">${f(`باقي ${e.qty}`, `${e.qty} left`)}</span>`), u(r.badge_rating, !0) && e.rating >= 4.8 && e.ratingCount >= 10 && a.push(c`<span class="bdg alt">★ ${f("الأعلى تقييماً", "Top rated")}</span>`), u(r.badge_seen, !0) && (y().seen[e.id] || 0) > 0 && a.push(c`<span class="bdg soft">👀 ${f("شاهدته", "Viewed")}</span>`), a;
  }
  render() {
    const e = this.c, r = this.items, a = d(e.layout, "grid"), n = u(e.category_tabs, !0) && r ? ["", ...new Set(r.map((s) => s.category).filter(Boolean))].slice(0, 6) : [""], i = r ? r.filter((s) => !n[this.tab] || s.category === n[this.tab]) : null, o = y();
    return this.shell(
      c`
      ${this.hints([
        this.auto && f("لم تختر منتجات؛ العنصر يعرض الآن من «" + d(e.auto_source, "best_selling") + "» في متجرك تلقائياً.", "No products picked: showing your store source automatically."),
        !R(e.rules).length && f("أضف «قاعدة» لتعرض منتجات مختلفة لزوار سناب أو في المساء مثلاً.", "Add a rule to show different products per source or time.")
      ])}
      ${this.why && u(e.show_why, !0) ? c`<div class="why">🧠 ${this.why}</div>` : ""}
      ${n.length > 2 ? c`<div class="tabs">${n.map((s, h) => c`<button class="chip ${h === this.tab ? "on" : ""}" @click=${() => this.tab = h}>${s || f("الكل", "All")}</button>`)}</div>` : ""}
      ${i == null ? c`<div class="skel"></div>` : c`<div class=${a === "rail" ? "rail" : "grid"} style=${`--cols:${m(e.cols, 4)};--mcols:${m(e.mcols, 2)};--ratio:${d(e.ratio, "1")}`}>
        ${i.map((s) => this.card(s, {
        badges: this.badges(s),
        quick: u(e.quick_add, !0),
        rating: u(e.show_rating, !0),
        extra: u(e.show_reason, !0) && ((o.seen[s.id] || 0) > 0 || s.category && (o.tags[s.category] || 0) > 1) && V(s, o) > 1 ? c`<span class="reason">${f("لأنه يشبه اللي تصفحته", "Similar to what you browsed")}</span>` : ""
      }))}</div>`}`,
      { eyebrow: f("مختار لك", "For you"), title: f("اختيارات تتغيّر معك", "Picks that adapt to you") }
    );
  }
};
E.styles = [z.base, W`
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; } .al-center .tabs { justify-content: center; }
    .why { display: inline-flex; gap: 8px; align-items: center; font-size: 13px; padding: 6px 12px; border-radius: 999px; background: color-mix(in srgb, var(--A) 12%, transparent); color: var(--A); margin-bottom: 16px; font-weight: 700; }
    .th-dark .why, .th-midnight .why, .th-accent .why { color: inherit; }
    .reason { font-size: 12px; opacity: .7; }
  `];
let k = E;
G([
  q()
], k.prototype, "items");
G([
  q()
], k.prototype, "why");
G([
  q()
], k.prototype, "auto");
G([
  q()
], k.prototype, "tab");
typeof k < "u" && k.registerSallaComponent("salla-baseera-for-you");
export {
  k as default
};
