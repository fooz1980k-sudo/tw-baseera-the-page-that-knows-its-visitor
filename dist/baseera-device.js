import { LitElement as j, nothing as A, html as s, css as R } from "lit";
import { property as O, state as D } from "lit/decorators.js";
const b = () => window.salla ?? window.Salla, T = async () => {
  var r, t;
  try {
    await ((t = (r = b()) == null ? void 0 : r.onReady) == null ? void 0 : t.call(r));
  } catch {
  }
}, F = () => {
  var r, t, e, n, a;
  try {
    const o = ((t = (r = b()) == null ? void 0 : r.lang) == null ? void 0 : t.locale) ?? ((a = (n = (e = b()) == null ? void 0 : e.config) == null ? void 0 : n.get) == null ? void 0 : a.call(n, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, L = () => F() === "en", i = (r, t) => L() ? t : r, l = (r, t = "") => {
  if (r == null) return t;
  if (typeof r == "string") {
    const e = r.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return l(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof r == "number" || typeof r == "boolean") return String(r);
  if (typeof r == "object") {
    const e = r, n = e[F()] ?? e.ar ?? e.en ?? Object.values(e).find((a) => typeof a == "string" && a);
    return typeof n == "string" && n.trim() ? n : t;
  }
  return t;
}, x = (r, t = "") => {
  const e = Array.isArray(r) ? r[0] : r, n = typeof e == "object" && e ? e.value : e;
  return n == null || n === "" ? t : String(n);
}, h = (r, t = 0) => {
  const e = Number(r);
  return r === "" || r == null || !Number.isFinite(e) ? t : e;
}, u = (r, t = !1) => r == null || r === "" ? t : r === !0 || r === "true" || r === 1 || r === "1", G = (r) => {
  var t, e;
  try {
    const n = (e = (t = b()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, r);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(r * 100) / 100} ${i("ر.س", "SAR")}`;
};
async function W(r, t = 1, e) {
  var n, a, o;
  await T();
  try {
    return await ((o = (a = (n = b()) == null ? void 0 : n.cart) == null ? void 0 : a.addItem) == null ? void 0 : o.call(a, e ? { id: r, quantity: t, notes: e } : { id: r, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function M(r, t = !0) {
  var e, n, a;
  try {
    (a = t ? (e = b()) == null ? void 0 : e.success : (n = b()) == null ? void 0 : n.error) == null || a(r);
  } catch {
  }
}
const U = (r, t) => {
  var e, n, a;
  try {
    (a = (n = (e = b()) == null ? void 0 : e.event) == null ? void 0 : n.on) == null || a.call(n, r, t);
  } catch {
  }
}, $ = "tw_smart_mem_v1", I = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function B() {
  try {
    return { ...I(), ...JSON.parse(localStorage.getItem($) || "{}") };
  } catch {
    return I();
  }
}
function q(r) {
  try {
    localStorage.setItem($, JSON.stringify(r));
  } catch {
  }
}
function C(r) {
  const t = B();
  return r(t), q(t), t;
}
function H() {
  let r = !1;
  try {
    r = !sessionStorage.getItem($), sessionStorage.setItem($, "1");
  } catch {
  }
  return r ? C((t) => {
    t.visits += 1, t.last = Date.now();
  }) : B();
}
const _ = (r, t = 1) => C((e) => {
  e.seen[r.id] = (e.seen[r.id] || 0) + t, e.prices = [...e.prices.slice(-29), r.price], r.category && (e.tags[r.category] = (e.tags[r.category] || 0) + t);
});
let E = !1;
function J() {
  E || (E = !0, U("cart::item.added", (r) => {
    var e;
    const t = Number(((e = r == null ? void 0 : r.data) == null ? void 0 : e.product_id) ?? 0);
    t && C((n) => {
      n.carted.includes(t) || (n.carted = [...n.carted.slice(-40), t]);
    });
  }));
}
const P = () => {
  const r = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || r >= 700 && r < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || r < 700 ? "mobile" : "desktop";
}, Y = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "other", K = () => {
  const r = navigator.userAgent;
  return /Snapchat/i.test(r) ? "Snapchat" : /musical_ly|TikTok|Bytedance/i.test(r) ? "TikTok" : /Instagram/i.test(r) ? "Instagram" : /FBAN|FBAV/i.test(r) ? "Facebook" : /Twitter/i.test(r) ? "X" : "";
}, X = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var V = Object.defineProperty, Q = (r, t, e, n) => {
  for (var a = void 0, o = r.length - 1, c; o >= 0; o--)
    (c = r[o]) && (a = c(t, e, a) || a);
  return a && V(t, e, a), a;
};
const Z = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, N = /* @__PURE__ */ new Set();
function tt(r) {
  const t = Z[r];
  if (!t || N.has(t)) return t;
  N.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const et = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, rt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], S = class S extends j {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), J(), H();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, e = P();
    return !!(u(t.s_hide_mobile) && e === "mobile" || u(t.s_hide_desktop) && e !== "mobile");
  }
  vars(t = "") {
    const e = this.c, n = [], a = (c, d) => {
      d !== "" && d != null && n.push(`${c}:${d}`);
    };
    u(e.s_custom_colors) && (a("--a", e.s_accent || ""), a("--a2", e.s_accent2 || ""), a("--bgc", e.s_bg || ""), a("--fgc", e.s_text || ""), a("--cardc", e.s_card || "")), a("--r", `${h(e.s_radius, 22)}px`), a("--gap", `${h(e.s_gap, 18)}px`), a("--ts", `${h(e.s_title_size, 38)}px`), a("--fs", `${h(e.s_text_size, 16)}px`), a("--pt", `${h(e.s_pad_top, 56)}px`), a("--pb", `${h(e.s_pad_bottom, 56)}px`), a("--maxw", et[x(e.s_width, "normal")] ?? "1240px"), a("--sh", rt[Math.max(0, Math.min(5, h(e.s_shadow, 2)))]), a("--ms", `${h(e.s_anim_ms, 700)}ms`), a("--ov", String(h(e.s_overlay, 45) / 100)), e.s_bg_image && a("--bgimg", `url("${String(e.s_bg_image)}")`);
    const o = tt(x(e.s_font, "inherit"));
    return o && a("font-family", `'${o}', inherit`), n.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${x(t.s_theme, "auto")}`,
      `al-${x(t.s_align, "start")}`,
      `an-${x(t.s_anim, "rise")}`,
      `pt-${x(t.s_pattern, "none")}`,
      `bs-${x(t.s_btn_style, "pill")}`,
      u(t.s_border) ? "bordered" : "",
      u(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, n = "", a = "", o = !0) {
    if (this.hiddenNow()) return A;
    const c = this.c, d = l(c.eyebrow, e.eyebrow ?? ""), m = l(c.title, e.title ?? ""), g = l(c.subtitle, e.sub ?? ""), f = o && u(c.s_show_head, !0) && (d || m || g);
    return s`<section class="${this.cls()} ${n}" style=${this.vars(a)} id=${String(c.s_anchor || "") || A}>
      <div class="wrap">${f ? s`<header class="head">${d ? s`<span class="eyebrow">${d}</span>` : ""}${m ? s`<h2 class="title">${m}</h2>` : ""}${g ? s`<p class="sub">${g}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !X() || !u(this.c.s_hints, !0) ? "" : s`<aside class="hints" role="note"><b>💡 ${i("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((n) => s`<li>${n}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var n;
    return s`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => _(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(n = e.badges) != null && n.length ? s`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => _(t)}>${t.name}</a>
        <div class="pr"><b>${G(t.price)}</b>${t.regular > t.price ? s`<s>${G(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? s`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? s` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? s`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? i("أضف للسلة", "Add to cart") : i("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, n) {
    _(t, 3), await W(t.id, e, n) ? M(i("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
S.base = R`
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
let y = S;
Q([
  O({ type: Object })
], y.prototype, "config");
var at = Object.defineProperty, nt = (r, t, e, n) => {
  for (var a = void 0, o = r.length - 1, c; o >= 0; o--)
    (c = r[o]) && (a = c(t, e, a) || a);
  return a && at(t, e, a), a;
};
const z = class z extends y {
  constructor() {
    super(...arguments), this.copied = !1;
  }
  render() {
    const t = this.c, e = P(), n = Y(), a = K(), o = location.href.split("#")[0], c = String(t.ios_url || ""), d = String(t.android_url || ""), m = String(t.whatsapp || "").replace(/\D/g, "");
    let g = "💬", f = "", v = "";
    const p = [];
    return e !== "desktop" && n === "ios" && c ? (g = "", f = l(t.ios_title, i("تطبيقنا على الآيفون", "Our iPhone app")), v = l(t.ios_text, i("تجربة أسرع وتنبيهات بالعروض", "Faster, with offer alerts")), p.push(s`<a class="btn" href=${c}>${i("حمّل من App Store", "Get it on the App Store")}</a>`)) : e !== "desktop" && n === "android" && d ? (g = "🤖", f = l(t.android_title, i("تطبيقنا على أندرويد", "Our Android app")), v = l(t.android_text, i("تجربة أسرع وتنبيهات بالعروض", "Faster, with offer alerts")), p.push(s`<a class="btn" href=${d}>${i("حمّل من Google Play", "Get it on Google Play")}</a>`)) : e !== "desktop" ? (g = "💬", f = l(t.mobile_title, i("محتار؟ كلّمنا بضغطة", "Need help? One tap away")), v = l(t.mobile_text, i("نرد عليك واتساب ونساعدك تختار", "We reply on WhatsApp and help you choose")), m && p.push(s`<a class="btn" href=${`https://wa.me/${m}?text=${encodeURIComponent(l(t.wa_message, i("السلام عليكم، عندي استفسار", "Hello, I have a question")))}`}>${i("واتساب", "WhatsApp")}</a>`), t.phone && p.push(s`<a class="btn ghost" href=${`tel:${t.phone}`}>${i("اتصال", "Call")}</a>`), p.length || (f = i("شارك المتجر مع أحبابك", "Share the store with friends"), v = i("أرسل الرابط بضغطة واحدة", "Send the link in one tap"), g = "📤", p.push(s`<a class="btn" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(o)}`}>${i("شاركه واتساب", "Share on WhatsApp")}</a>`))) : (g = "📲", f = l(t.desktop_title, i("كمّل التسوق من جوالك", "Continue on your phone")), v = l(t.desktop_text, i("أرسل رابط الصفحة لجوالك وكمّل من وين ما كنت", "Send this page to your phone and continue anywhere")), p.push(s`<a class="btn" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(o)}`}>${i("أرسله لي واتساب", "Send via WhatsApp")}</a>`), p.push(s`<button class="btn ghost" @click=${() => {
      var w;
      (w = navigator.clipboard) == null || w.writeText(o), this.copied = !0;
    }}>${this.copied ? i("تم النسخ ✓", "Copied ✓") : i("انسخ الرابط", "Copy link")}</button>`)), !p.length && !(a && u(t.inapp_tip, !0)) ? A : this.shell(s`<div class="panel">
      ${p.length ? s`<div class="row"><div class="ic">${g}</div><div><h3>${f}</h3><p>${v}</p></div><div class="acts">${p}</div></div>` : ""}
      ${a && u(t.inapp_tip, !0) ? s`<div class="inapp"><span>⚡ ${l(t.inapp_text, i(`تتصفح من داخل ${a}؟ افتح الصفحة في المتصفح لدفع أسرع بـ Apple Pay ومدى`, `Browsing inside ${a}? Open in your browser for faster Apple Pay checkout`))}</span>
        <button class="btn sm" @click=${() => {
      var w;
      (w = navigator.clipboard) == null || w.writeText(o), this.copied = !0;
    }}>${this.copied ? i("تم ✓", "Done ✓") : i("انسخ الرابط", "Copy link")}</button></div>` : ""}
    </div>`, { title: "" });
  }
};
z.styles = [y.base, R`
    .row { display: grid; grid-template-columns: auto 1fr auto; gap: 18px; align-items: center; }
    @media (max-width: 760px) { .row { grid-template-columns: 1fr; text-align: center; justify-items: center; } }
    .ic { width: 64px; height: 64px; border-radius: 20px; display: grid; place-items: center; font-size: 30px; background: color-mix(in srgb, var(--A) 15%, transparent); }
    h3 { margin: 0 0 4px; font-size: clamp(20px, 2.4vw, 28px); } p { margin: 0; opacity: .75; line-height: 1.7; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
    .inapp { margin-top: 14px; padding: 12px 16px; border-radius: 14px; background: #fff7e6; color: #6b4a00; font-size: 14px; display: flex; gap: 10px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
  `];
let k = z;
nt([
  D()
], k.prototype, "copied");
typeof k < "u" && k.registerSallaComponent("salla-baseera-device");
export {
  k as default
};
