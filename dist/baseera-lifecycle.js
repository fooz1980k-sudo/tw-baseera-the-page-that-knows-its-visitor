import { LitElement as K, nothing as B, html as g, css as T } from "lit";
import { property as V, state as N } from "lit/decorators.js";
const u = () => window.salla ?? window.Salla, I = async () => {
  var t, a;
  try {
    await ((a = (t = u()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, W = () => {
  var t, a, r, n, e;
  try {
    const i = ((a = (t = u()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((e = (n = (r = u()) == null ? void 0 : r.config) == null ? void 0 : n.get) == null ? void 0 : e.call(n, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, X = () => W() === "en", h = (t, a) => X() ? a : t, H = (t) => {
  var a, r, n;
  try {
    return (n = (r = (a = u()) == null ? void 0 : a.config) == null ? void 0 : r.get) == null ? void 0 : n.call(r, t);
  } catch {
    return;
  }
}, y = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const r = t.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return y(JSON.parse(r), a);
      } catch {
      }
    return r || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const r = t, n = r[W()] ?? r.ar ?? r.en ?? Object.values(r).find((e) => typeof e == "string" && e);
    return typeof n == "string" && n.trim() ? n : a;
  }
  return a;
}, x = (t, a = "") => {
  const r = Array.isArray(t) ? t[0] : t, n = typeof r == "object" && r ? r.value : r;
  return n == null || n === "" ? a : String(n);
}, b = (t, a = 0) => {
  const r = Number(t);
  return t === "" || t == null || !Number.isFinite(r) ? a : r;
}, v = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", p = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, r = Number(a);
  return Number.isFinite(r) ? r : 0;
}, Q = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function U(t) {
  var o, c, d, f, l, k, $, m, O;
  const a = p(t == null ? void 0 : t.sale_price), r = p((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), n = a && a < r ? a : p(t == null ? void 0 : t.price) || r, e = Math.max(p(t == null ? void 0 : t.regular_price), p(t == null ? void 0 : t.price), n), i = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((S) => String((S == null ? void 0 : S.url) ?? S ?? "")).filter(Boolean), s = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((o = t == null ? void 0 : t.image) == null ? void 0 : o.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? i[0] ?? ""),
    images: i,
    price: n,
    regular: e,
    discount: e > n ? Math.round((1 - n / e) * 100) : 0,
    rating: p(((c = t == null ? void 0 : t.rating) == null ? void 0 : c.stars) ?? ((d = t == null ? void 0 : t.rating) == null ? void 0 : d.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: p((f = t == null ? void 0 : t.rating) == null ? void 0 : f.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : p(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: s == null || s === "" || !Number.isFinite(Number(s)) ? null : Number(s),
    endsAt: Q((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((l = t == null ? void 0 : t.category) == null ? void 0 : l.name) ?? (($ = (k = t == null ? void 0 : t.categories) == null ? void 0 : k[0]) == null ? void 0 : $.name) ?? ""),
    brand: String(((m = t == null ? void 0 : t.brand) == null ? void 0 : m.name) ?? ""),
    promo: String(((O = t == null ? void 0 : t.promotion) == null ? void 0 : O.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const Z = (t) => (Array.isArray(t) ? t : []).map((a) => Number(typeof a == "object" && a ? a.value : a)).filter((a) => Number.isFinite(a) && a > 0), _ = /* @__PURE__ */ new Map();
async function tt(t) {
  var n, e, i;
  const a = (n = u()) == null ? void 0 : n.product;
  if (!a) return null;
  const r = a.getDetails ? a.getDetails.bind(a) : (i = (e = a.api) == null ? void 0 : e.getDetails) == null ? void 0 : i.bind(a.api);
  if (!r) return null;
  try {
    const s = await r(t, ["images", "sold_quantity", "category"]), o = U((s == null ? void 0 : s.data) ?? s);
    return o.name ? o : null;
  } catch {
    return null;
  }
}
async function E(t) {
  await I();
  const a = "ids:" + t.join(",");
  return _.has(a) || _.set(a, Promise.all(t.map(tt)).then((r) => r.filter((n) => !!n))), _.get(a);
}
async function M(t, a = [], r = 12) {
  await I();
  const n = `src:${t}:${a.join(",")}:${r}`;
  return _.has(n) || _.set(n, (async () => {
    var s, o, c, d;
    const e = (s = u()) == null ? void 0 : s.product, i = e != null && e.fetch ? e.fetch.bind(e) : (c = (o = e == null ? void 0 : e.api) == null ? void 0 : o.fetch) == null ? void 0 : c.bind(e.api);
    if (!i) return [];
    try {
      const f = { source: t, per_page: r };
      a.length && (f.source_value = a);
      const l = await i(f);
      return (Array.isArray(l == null ? void 0 : l.data) ? l.data : Array.isArray(l) ? l : ((d = l == null ? void 0 : l.data) == null ? void 0 : d.products) ?? []).map(U).filter(($) => $.name).slice(0, r);
    } catch {
      return [];
    }
  })()), _.get(n);
}
async function at(t, a = "best_selling", r = 12) {
  const n = Z(t);
  if (n.length) return { items: (await E(n)).slice(0, r), auto: !1 };
  let e = await M(a, [], r);
  return !e.length && a !== "latest" && (e = await M("latest", [], r)), { items: e, auto: !0 };
}
const j = (t) => {
  var a, r;
  try {
    const n = (r = (a = u()) == null ? void 0 : a.money) == null ? void 0 : r.call(a, t);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${h("ر.س", "SAR")}`;
};
async function rt(t, a = 1, r) {
  var n, e, i;
  await I();
  try {
    return await ((i = (e = (n = u()) == null ? void 0 : n.cart) == null ? void 0 : e.addItem) == null ? void 0 : i.call(e, r ? { id: t, quantity: a, notes: r } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
function et(t, a = !0) {
  var r, n, e;
  try {
    (e = a ? (r = u()) == null ? void 0 : r.success : (n = u()) == null ? void 0 : n.error) == null || e(t);
  } catch {
  }
}
async function nt() {
  var t, a, r, n, e, i, s, o;
  await I();
  try {
    const c = await ((s = ((a = (t = u()) == null ? void 0 : t.cart) == null ? void 0 : a.details) ?? ((e = (n = (r = u()) == null ? void 0 : r.cart) == null ? void 0 : n.api) == null ? void 0 : e.details)) == null ? void 0 : s.call((i = u()) == null ? void 0 : i.cart, null)), d = ((o = c == null ? void 0 : c.data) == null ? void 0 : o.cart) ?? (c == null ? void 0 : c.data) ?? c;
    if (!d) return null;
    const f = Array.isArray(d.items) ? d.items : [];
    return { total: p(d.sub_total ?? d.total), count: f.reduce((l, k) => l + p(k.quantity || 1), 0), ids: f.map((l) => Number(l.product_id ?? l.id)) };
  } catch {
    return null;
  }
}
const it = (t, a) => {
  var r, n, e;
  try {
    (e = (n = (r = u()) == null ? void 0 : r.event) == null ? void 0 : n.on) == null || e.call(n, t, a);
  } catch {
  }
}, st = () => String(H("store.name") ?? ""), ot = () => String(H("user.first_name") ?? "").trim(), C = "tw_smart_mem_v1", P = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function z() {
  try {
    return { ...P(), ...JSON.parse(localStorage.getItem(C) || "{}") };
  } catch {
    return P();
  }
}
function ct(t) {
  try {
    localStorage.setItem(C, JSON.stringify(t));
  } catch {
  }
}
function F(t) {
  const a = z();
  return t(a), ct(a), a;
}
function lt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(C), sessionStorage.setItem(C, "1");
  } catch {
  }
  return t ? F((a) => {
    a.visits += 1, a.last = Date.now();
  }) : z();
}
const D = (t, a = 1) => F((r) => {
  r.seen[t.id] = (r.seen[t.id] || 0) + a, r.prices = [...r.prices.slice(-29), t.price], t.category && (r.tags[t.category] = (r.tags[t.category] || 0) + a);
});
let Y = !1;
function dt() {
  Y || (Y = !0, it("cart::item.added", (t) => {
    var r;
    const a = Number(((r = t == null ? void 0 : t.data) == null ? void 0 : r.product_id) ?? 0);
    a && F((n) => {
      n.carted.includes(a) || (n.carted = [...n.carted.slice(-40), a]);
    });
  }));
}
const gt = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, J = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var ut = Object.defineProperty, ht = (t, a, r, n) => {
  for (var e = void 0, i = t.length - 1, s; i >= 0; i--)
    (s = t[i]) && (e = s(a, r, e) || e);
  return e && ut(a, r, e), e;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, L = /* @__PURE__ */ new Set();
function mt(t) {
  const a = ft[t];
  if (!a || L.has(a)) return a;
  L.add(a);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), a;
}
const bt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, pt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], q = class q extends K {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), dt(), lt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var r;
      a.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, r = gt();
    return !!(v(a.s_hide_mobile) && r === "mobile" || v(a.s_hide_desktop) && r !== "mobile");
  }
  vars(a = "") {
    const r = this.c, n = [], e = (s, o) => {
      o !== "" && o != null && n.push(`${s}:${o}`);
    };
    v(r.s_custom_colors) && (e("--a", r.s_accent || ""), e("--a2", r.s_accent2 || ""), e("--bgc", r.s_bg || ""), e("--fgc", r.s_text || ""), e("--cardc", r.s_card || "")), e("--r", `${b(r.s_radius, 22)}px`), e("--gap", `${b(r.s_gap, 18)}px`), e("--ts", `${b(r.s_title_size, 38)}px`), e("--fs", `${b(r.s_text_size, 16)}px`), e("--pt", `${b(r.s_pad_top, 56)}px`), e("--pb", `${b(r.s_pad_bottom, 56)}px`), e("--maxw", bt[x(r.s_width, "normal")] ?? "1240px"), e("--sh", pt[Math.max(0, Math.min(5, b(r.s_shadow, 2)))]), e("--ms", `${b(r.s_anim_ms, 700)}ms`), e("--ov", String(b(r.s_overlay, 45) / 100)), r.s_bg_image && e("--bgimg", `url("${String(r.s_bg_image)}")`);
    const i = mt(x(r.s_font, "inherit"));
    return i && e("font-family", `'${i}', inherit`), n.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${x(a.s_theme, "auto")}`,
      `al-${x(a.s_align, "start")}`,
      `an-${x(a.s_anim, "rise")}`,
      `pt-${x(a.s_pattern, "none")}`,
      `bs-${x(a.s_btn_style, "pill")}`,
      v(a.s_border) ? "bordered" : "",
      v(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, r = {}, n = "", e = "", i = !0) {
    if (this.hiddenNow()) return B;
    const s = this.c, o = y(s.eyebrow, r.eyebrow ?? ""), c = y(s.title, r.title ?? ""), d = y(s.subtitle, r.sub ?? ""), f = i && v(s.s_show_head, !0) && (o || c || d);
    return g`<section class="${this.cls()} ${n}" style=${this.vars(e)} id=${String(s.s_anchor || "") || B}>
      <div class="wrap">${f ? g`<header class="head">${o ? g`<span class="eyebrow">${o}</span>` : ""}${c ? g`<h2 class="title">${c}</h2>` : ""}${d ? g`<p class="sub">${d}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const r = a.filter(Boolean);
    return !r.length || !J() || !v(this.c.s_hints, !0) ? "" : g`<aside class="hints" role="note"><b>💡 ${h("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((n) => g`<li>${n}</li>`)}</ul></aside>`;
  }
  card(a, r = {}) {
    var n;
    return g`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => D(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(n = r.badges) != null && n.length ? g`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => D(a)}>${a.name}</a>
        <div class="pr"><b>${j(a.price)}</b>${a.regular > a.price ? g`<s>${j(a.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && a.rating > 0 ? g`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? g` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? g`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? h("أضف للسلة", "Add to cart") : h("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, r = 1, n) {
    D(a, 3), await rt(a.id, r, n) ? et(h("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
q.base = T`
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
let A = q;
ht([
  V({ type: Object })
], A.prototype, "config");
var xt = Object.defineProperty, G = (t, a, r, n) => {
  for (var e = void 0, i = t.length - 1, s; i >= 0; i--)
    (s = t[i]) && (e = s(a, r, e) || e);
  return e && xt(a, r, e), e;
};
const vt = {
  new: ["✨ أول زيارة", "حياك في {store}", "خذ جولة، وهذي أشياء يحبها عملاؤنا", "✨ First visit", "Welcome to {store}", "Take a tour, here is what our customers love"],
  returning: ["👋 رجعت لنا", "حياك من جديد{name}", "هذي المنتجات اللي شفتها آخر مرة", "👋 You are back", "Welcome back{name}", "Here is what you looked at last time"],
  cart: ["🛒 سلتك بانتظارك", "باقي خطوة وتكون لك", "منتجاتك محفوظة في السلة", "🛒 Your cart is waiting", "One step left", "Your items are saved in the cart"],
  loyal: ["💛 من أهل البيت", "زيارتك رقم {visits}… شكراً لك{name}", "وجودك يفرحنا، وهذا شي يليق بك", "💛 One of us", "Visit number {visits}, thank you{name}", "Glad to see you again"]
}, R = class R extends A {
  constructor() {
    super(...arguments), this.stage = "new", this.prods = [], this.cartInfo = null, this.copied = !1, this.seq = 0;
  }
  willUpdate(a) {
    a.has("config") && this.load();
  }
  async load() {
    const a = ++this.seq, r = this.c, n = z(), e = await nt();
    let i = n.visits >= b(r.loyal_after, 4) ? "loyal" : n.visits > 1 ? "returning" : "new";
    e && e.count > 0 && v(r.cart_stage, !0) && (i = "cart");
    const s = x(r.preview_stage, "auto");
    s !== "auto" && J() && (i = s);
    let o = [];
    i === "cart" && e ? o = await E(e.ids.slice(0, 5)) : (i === "returning" || i === "loyal") && (o = await E(Object.entries(n.seen).sort((c, d) => d[1] - c[1]).slice(0, 5).map(([c]) => Number(c)))), o.length || (o = (await at(r.products, x(r.auto_source, "best_selling"), 5)).items), a === this.seq && (this.stage = i, this.prods = o, this.cartInfo = e);
  }
  render() {
    const a = this.c, r = this.stage, n = vt[r], e = h("a", "b") === "b", i = ot(), s = z(), o = (m) => m.replace("{store}", st() || h("متجرنا", "our store")).replace("{name}", i ? e ? `, ${i}` : ` يا ${i}` : "").replace("{visits}", String(s.visits)), c = y(a[`${r}_eyebrow`]) || n[e ? 3 : 0], d = o(y(a[`${r}_title`]) || n[e ? 4 : 1]), f = o(y(a[`${r}_text`]) || n[e ? 5 : 2]), l = String(a[`${r}_coupon`] || ""), k = y(a[`${r}_button`]) || (r === "cart" ? h("أكمل الطلب", "Checkout") : h("تسوّق الآن", "Shop now")), $ = String(a[`${r}_link`] || (r === "cart" ? "/cart" : "/"));
    return this.shell(g`
      ${this.hints([h("للمعاينة: غيّر «اعرض المرحلة» لتشوف كل حالة.", "Use «Preview stage» to see each state.")])}
      <div class="panel box"><div>
        <span class="stage">${c}</span><h3>${d}</h3><p>${f}</p>
        ${r === "cart" && this.cartInfo ? g`<div class="sum"><span>${h("عدد المنتجات", "Items")}<b>${this.cartInfo.count}</b></span><span>${h("المجموع", "Subtotal")}<b>${j(this.cartInfo.total)}</b></span></div>` : ""}
        <div class="acts">${l ? g`<button class="cp" @click=${() => {
      var m;
      (m = navigator.clipboard) == null || m.writeText(l), this.copied = !0;
    }}>${h("كودك", "Your code")} <code>${l}</code> ${this.copied ? "✓" : ""}</button>` : ""}<a class="btn" href=${$}>${k}</a></div>
      </div>
      ${v(a.show_products, !0) && this.prods.length ? g`<div class="stack">${this.prods.map((m) => g`<a href=${m.url} title=${m.name}><img src=${m.image} alt=${m.name} loading="lazy" /></a>`)}</div>` : ""}
      </div>`, { title: "" });
  }
};
R.styles = [A.base, T`
    .box { display: grid; grid-template-columns: 1.1fr 1fr; gap: calc(var(--gap) * 1.4); align-items: center; }
    @media (max-width: 860px) { .box { grid-template-columns: 1fr; } }
    .stage { display: inline-flex; padding: 6px 14px; border-radius: 999px; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); font-weight: 800; font-size: 13px; }
    .th-accent .stage, .th-dark .stage, .th-midnight .stage { color: inherit; }
    h3 { margin: 12px 0 8px; font-size: clamp(26px, 3.6vw, 44px); line-height: 1.2; } p { margin: 0 0 18px; opacity: .78; line-height: 1.8; }
    .stack { display: flex; } .stack a { width: clamp(80px, 12vw, 130px); aspect-ratio: 3/4; border-radius: 18px; overflow: hidden; margin-inline-start: -26px; border: 4px solid var(--CARD); box-shadow: var(--sh); transition: transform .3s; background: #8881; }
    .stack a:first-child { margin-inline-start: 0; } .stack a:nth-child(even) { transform: translateY(14px) rotate(3deg); } .stack a:nth-child(odd) { transform: rotate(-3deg); } .stack a:hover { transform: translateY(-8px) rotate(0); z-index: 2; }
    .stack img { width: 100%; height: 100%; object-fit: cover; }
    .sum { display: flex; gap: 16px; flex-wrap: wrap; margin: 0 0 16px; font-size: 14px; } .sum b { color: var(--A); font-size: 20px; display: block; }
    .cp { border: 1.5px dashed var(--A); border-radius: 12px; padding: 8px 14px; background: transparent; color: inherit; font: inherit; cursor: pointer; margin-inline-end: 8px; } .cp code { font-weight: 800; letter-spacing: .1em; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
  `];
let w = R;
G([
  N()
], w.prototype, "stage");
G([
  N()
], w.prototype, "prods");
G([
  N()
], w.prototype, "cartInfo");
G([
  N()
], w.prototype, "copied");
typeof w < "u" && w.registerSallaComponent("salla-baseera-lifecycle");
export {
  w as default
};
