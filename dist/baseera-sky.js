import { LitElement as J, nothing as I, html as o, css as M } from "lit";
import { property as K, state as U } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, X = async () => {
  var a, t;
  try {
    await ((t = (a = f()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, L = () => {
  var a, t, e, r, n;
  try {
    const i = ((t = (a = f()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((n = (r = (e = f()) == null ? void 0 : e.config) == null ? void 0 : r.get) == null ? void 0 : n.call(r, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, O = () => L() === "en", g = (a, t) => O() ? t : a, Q = (a) => {
  var t, e, r;
  try {
    return (r = (e = (t = f()) == null ? void 0 : t.config) == null ? void 0 : e.get) == null ? void 0 : r.call(e, a);
  } catch {
    return;
  }
}, h = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const e = a.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return h(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const e = a, r = e[L()] ?? e.ar ?? e.en ?? Object.values(e).find((n) => typeof n == "string" && n);
    return typeof r == "string" && r.trim() ? r : t;
  }
  return t;
}, p = (a, t = "") => {
  const e = Array.isArray(a) ? a[0] : a, r = typeof e == "object" && e ? e.value : e;
  return r == null || r === "" ? t : String(r);
}, d = (a, t = 0) => {
  const e = Number(a);
  return a === "" || a == null || !Number.isFinite(e) ? t : e;
}, l = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", V = (a) => Array.isArray(a) ? a : [], N = (a) => {
  var t, e;
  try {
    const r = (e = (t = f()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, a);
    if (r) return String(r);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${g("ر.س", "SAR")}`;
};
async function Z(a, t = 1, e) {
  var r, n, i;
  await X();
  try {
    return await ((i = (n = (r = f()) == null ? void 0 : r.cart) == null ? void 0 : n.addItem) == null ? void 0 : i.call(n, e ? { id: a, quantity: t, notes: e } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function tt(a, t = !0) {
  var e, r, n;
  try {
    (n = t ? (e = f()) == null ? void 0 : e.success : (r = f()) == null ? void 0 : r.error) == null || n(a);
  } catch {
  }
}
const et = (a, t) => {
  var e, r, n;
  try {
    (n = (r = (e = f()) == null ? void 0 : e.event) == null ? void 0 : r.on) == null || n.call(r, a, t);
  } catch {
  }
}, at = () => String(Q("user.first_name") ?? "").trim(), k = "tw_smart_mem_v1", F = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function P() {
  try {
    return { ...F(), ...JSON.parse(localStorage.getItem(k) || "{}") };
  } catch {
    return F();
  }
}
function rt(a) {
  try {
    localStorage.setItem(k, JSON.stringify(a));
  } catch {
  }
}
function C(a) {
  const t = P();
  return a(t), rt(t), t;
}
function nt() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(k), sessionStorage.setItem(k, "1");
  } catch {
  }
  return a ? C((t) => {
    t.visits += 1, t.last = Date.now();
  }) : P();
}
const A = (a, t = 1) => C((e) => {
  e.seen[a.id] = (e.seen[a.id] || 0) + t, e.prices = [...e.prices.slice(-29), a.price], a.category && (e.tags[a.category] = (e.tags[a.category] || 0) + t);
});
let R = !1;
function it() {
  R || (R = !0, et("cart::item.added", (a) => {
    var e;
    const t = Number(((e = a == null ? void 0 : a.data) == null ? void 0 : e.product_id) ?? 0);
    t && C((r) => {
      r.carted.includes(t) || (r.carted = [...r.carted.slice(-40), t]);
    });
  }));
}
const ot = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, st = (a = /* @__PURE__ */ new Date()) => {
  const t = a.getHours();
  return t >= 5 && t < 11 ? "morning" : t >= 11 && t < 15 ? "noon" : t >= 15 && t < 19 ? "evening" : t >= 19 ? "night" : "late";
}, ct = (a = /* @__PURE__ */ new Date()) => a.getDay() === 5 || a.getDay() === 6, dt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var lt = Object.defineProperty, pt = (a, t, e, r) => {
  for (var n = void 0, i = a.length - 1, s; i >= 0; i--)
    (s = a[i]) && (n = s(t, e, n) || n);
  return n && lt(t, e, n), n;
};
const gt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, B = /* @__PURE__ */ new Set();
function ft(a) {
  const t = gt[a];
  if (!t || B.has(t)) return t;
  B.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const ut = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, ht = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], S = class S extends J {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), it(), nt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((r) => r.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's schedule or device rule? */
  hiddenNow() {
    const t = this.c, e = Date.now(), r = Date.parse(String(t.s_from || "")), n = Date.parse(String(t.s_to || ""));
    if (Number.isFinite(r) && e < r || Number.isFinite(n) && e > n) return !0;
    const i = ot();
    return !!(l(t.s_hide_mobile) && i === "mobile" || l(t.s_hide_desktop) && i !== "mobile");
  }
  vars(t = "") {
    const e = this.c, r = [], n = (s, c) => {
      c !== "" && c != null && r.push(`${s}:${c}`);
    };
    n("--a", e.s_accent || ""), n("--a2", e.s_accent2 || ""), n("--bgc", e.s_bg || ""), n("--fgc", e.s_text || ""), n("--cardc", e.s_card || ""), n("--r", `${d(e.s_radius, 22)}px`), n("--gap", `${d(e.s_gap, 18)}px`), n("--ts", `${d(e.s_title_size, 38)}px`), n("--fs", `${d(e.s_text_size, 16)}px`), n("--pt", `${d(e.s_pad_top, 56)}px`), n("--pb", `${d(e.s_pad_bottom, 56)}px`), n("--maxw", ut[p(e.s_width, "normal")] ?? "1240px"), n("--sh", ht[Math.max(0, Math.min(5, d(e.s_shadow, 2)))]), n("--ms", `${d(e.s_anim_ms, 700)}ms`), n("--ov", String(d(e.s_overlay, 45) / 100)), e.s_bg_image && n("--bgimg", `url("${String(e.s_bg_image)}")`);
    const i = ft(p(e.s_font, "inherit"));
    return i && n("font-family", `'${i}', inherit`), r.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${p(t.s_theme, "auto")}`,
      `al-${p(t.s_align, "start")}`,
      `an-${p(t.s_anim, "rise")}`,
      `pt-${p(t.s_pattern, "none")}`,
      `bs-${p(t.s_btn_style, "pill")}`,
      l(t.s_border) ? "bordered" : "",
      l(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, r = "", n = "", i = !0) {
    if (this.hiddenNow()) return I;
    const s = this.c, c = h(s.eyebrow, e.eyebrow ?? ""), u = h(s.title, e.title ?? ""), m = h(s.subtitle, e.sub ?? ""), w = i && l(s.s_show_head, !0) && (c || u || m);
    return o`<section class="${this.cls()} ${r}" style=${this.vars(n)} id=${String(s.s_anchor || "") || I}>
      <div class="wrap">${w ? o`<header class="head">${c ? o`<span class="eyebrow">${c}</span>` : ""}${u ? o`<h2 class="title">${u}</h2>` : ""}${m ? o`<p class="sub">${m}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !dt() || !l(this.c.s_hints, !0) ? "" : o`<aside class="hints" role="note"><b>💡 ${g("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((r) => o`<li>${r}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var r;
    return o`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => A(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(r = e.badges) != null && r.length ? o`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => A(t)}>${t.name}</a>
        <div class="pr"><b>${N(t.price)}</b>${t.regular > t.price ? o`<s>${N(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? o`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? o` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? o`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? g("أضف للسلة", "Add to cart") : g("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, r) {
    A(t, 3), await Z(t.id, e, r) ? tt(g("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
S.base = M`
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
let x = S;
pt([
  K({ type: Object })
], x.prototype, "config");
var bt = Object.defineProperty, mt = (a, t, e, r) => {
  for (var n = void 0, i = a.length - 1, s; i >= 0; i--)
    (s = a[i]) && (n = s(t, e, n) || n);
  return n && bt(t, e, n), n;
};
const j = { morning: ["#ffd9a8", "#8ec5ff"], noon: ["#7cc4ff", "#cfeaff"], evening: ["#ff9a62", "#7b4fa1"], night: ["#1b2a5a", "#0b1026"], late: ["#0b1026", "#020308"] }, xt = {
  morning: ["صباح الخير", "ابدأ يومك بشيء يفرحك", "Good morning", "Start your day with something you love"],
  noon: ["يومك سعيد", "استراحة قصيرة؟ تصفّح الجديد", "Good afternoon", "Short break? See what is new"],
  evening: ["مساء الخير", "اختيارات المساء جاهزة", "Good evening", "Evening picks are ready"],
  night: ["مساء النور", "وقت هادي للتسوق براحتك", "Good evening", "A calm time to shop"],
  late: ["سهرانين؟", "المتجر صاحي معك", "Up late?", "The store is awake with you"]
}, vt = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], D = class D extends x {
  constructor() {
    super(...arguments), this.now = /* @__PURE__ */ new Date(), this.tm = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this.tm = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 3e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.tm);
  }
  /** Real support status from the merchant's hours (Saudi weekend aware). */
  support() {
    const t = this.c;
    if (!l(t.show_hours, !0)) return null;
    const e = d(t.open_from, 9), r = d(t.open_to, 23), n = l(t.closed_friday, !1) && this.now.getDay() === 5, i = this.now.getHours() + this.now.getMinutes() / 60, s = !n && (e < r ? i >= e && i < r : i >= e || i < r), c = (u) => `${(u + 11) % 12 + 1}${u < 12 ? g(" ص", " am") : g(" م", " pm")}`;
    return { open: s, text: s ? g(`خدمة العملاء متاحة الآن حتى ${c(r)}`, `Support is online until ${c(r)}`) : g(`نرد عليك من ${c(e)}${n ? " يوم السبت" : ""}`, `We reply from ${c(e)}`) };
  }
  render() {
    const t = this.c, e = O(), r = st(this.now), n = ct(this.now), i = V(t.moments).find((y) => (p(y.time, "any") === "any" || p(y.time) === r) && (p(y.day, "any") === "any" || p(y.day) === "weekend" === n)), s = xt[r], c = at(), u = i && h(i.title) || `${s[e ? 2 : 0]}${c ? e ? `, ${c}` : ` يا ${c}` : ""}`, m = i && h(i.text) || (n && l(t.weekend_line, !0) ? g("ويكند سعيد! خذ وقتك في التصفح", "Happy weekend! Take your time") : s[e ? 3 : 1]), w = i && h(i.button) || h(t.button, g("تسوّق الآن", "Shop now")), T = String(i && i.link || t.link || "/"), b = this.now.getHours() + this.now.getMinutes() / 60, $ = b >= 5.5 && b < 18.5, z = $ ? (b - 5.5) / 13 : ((b < 5.5 ? b + 24 : b) - 18.5) / 11, G = 8 + z * 84, H = 70 - Math.sin(z * Math.PI) * 55, [W, Y] = [String(t[`${r}_top`] || j[r][0]), String(t[`${r}_bottom`] || j[r][1])], _ = this.support(), E = String(i && i.image || ""), q = new Intl.DateTimeFormat(e ? "en-GB" : "ar-SA-u-nu-latn", { hour: "numeric", minute: "2-digit" }).format(this.now);
    return this.shell(o`<div class="sky" style=${`--s1:${W};--s2:${Y};--h:${d(t.height, 340)}px;--st:${$ ? 0 : 1};${t.sky_text ? `--skyfg:${t.sky_text}` : ""}`}>
        <div class="stars"></div>${l(t.show_orb, !0) ? o`<div class="orb ${$ ? "sun" : "moon"}" style=${`--x:${document.documentElement.dir === "rtl" ? 100 - G : G}%;--y:${H}%`}></div>` : ""}
        ${E ? o`<img src=${E} alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;mix-blend-mode:luminosity" />` : ""}
        ${l(t.show_dunes, !0) ? o`<div class="dunes"></div>` : ""}
        <div class="c">
          ${l(t.show_clock, !0) ? o`<div class="clock"><span>🕰️ ${q}</span><span>${e ? this.now.toLocaleDateString("en-GB", { weekday: "long" }) : vt[this.now.getDay()]}</span>${_ ? o`<span class="open"><i class="dot ${_.open ? "" : "off"}"></i>${_.text}</span>` : ""}</div>` : ""}
          <h3>${u}</h3><p>${m}</p>
          ${w ? o`<div><a class="btn" href=${T}>${w}</a></div>` : ""}
        </div></div>`, { title: "" });
  }
};
D.styles = [x.base, M`
    .sky { position: relative; overflow: hidden; border-radius: var(--r); min-height: var(--h, 340px); background: linear-gradient(180deg, var(--s1), var(--s2)); color: var(--skyfg, #fff); display: grid; align-items: end; box-shadow: var(--sh); transition: background 2s; }
    .orb { position: absolute; width: 90px; height: 90px; border-radius: 50%; left: var(--x); top: var(--y); transform: translate(-50%, -50%); transition: all 2s; }
    .sun { background: radial-gradient(circle, #fff6c9, #ffd166 60%, #ffb34700 72%); box-shadow: 0 0 80px 30px #ffd16655; }
    .moon { background: radial-gradient(circle at 35% 35%, #fffbe8, #e9e3c9 60%); box-shadow: 0 0 60px 10px #fff3; }
    .stars { position: absolute; inset: 0; background-image: radial-gradient(1.5px 1.5px at 20% 30%, #fff, transparent), radial-gradient(1px 1px at 70% 20%, #fff, transparent), radial-gradient(1.2px 1.2px at 40% 60%, #fff, transparent), radial-gradient(1px 1px at 85% 55%, #fff, transparent), radial-gradient(1.4px 1.4px at 10% 75%, #fff, transparent), radial-gradient(1px 1px at 55% 35%, #fff, transparent); opacity: var(--st, 0); animation: tw 4s ease-in-out infinite alternate; } @keyframes tw { to { opacity: calc(var(--st) * .5); } }
    .dunes { position: absolute; inset: auto 0 0 0; height: 38%; background: radial-gradient(120% 100% at 30% 100%, #0003 0 55%, transparent 56%), radial-gradient(120% 100% at 80% 110%, #0004 0 55%, transparent 56%); }
    .c { position: relative; z-index: 1; padding: clamp(22px, 4vw, 48px); display: grid; gap: 10px; max-width: 760px; }
    .clock { font-variant-numeric: tabular-nums; font-size: 13px; font-weight: 700; opacity: .9; display: flex; gap: 10px; flex-wrap: wrap; }
    .clock span { background: #ffffff26; backdrop-filter: blur(6px); padding: 5px 12px; border-radius: 999px; }
    h3 { margin: 0; font-size: clamp(28px, 4.4vw, 52px); line-height: 1.15; } p { margin: 0; opacity: .9; font-size: 17px; line-height: 1.8; }
    .open { display: inline-flex; gap: 8px; align-items: center; } .dot { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 4px #22c55e44; } .dot.off { background: #f59e0b; box-shadow: 0 0 0 4px #f59e0b44; }
    .th-accent .btn:not(.ghost), .btn { background: #fff; color: #111; }
  `];
let v = D;
mt([
  U()
], v.prototype, "now");
typeof v < "u" && v.registerSallaComponent("salla-baseera-sky");
export {
  v as default
};
