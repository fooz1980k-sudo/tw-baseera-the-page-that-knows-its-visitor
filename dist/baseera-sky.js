import { LitElement as K, nothing as R, html as i, css as L } from "lit";
import { property as U, state as X } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, Q = async () => {
  var e, t;
  try {
    await ((t = (e = f()) == null ? void 0 : e.onReady) == null ? void 0 : t.call(e));
  } catch {
  }
}, O = () => {
  var e, t, a, r, n;
  try {
    const o = ((t = (e = f()) == null ? void 0 : e.lang) == null ? void 0 : t.locale) ?? ((n = (r = (a = f()) == null ? void 0 : a.config) == null ? void 0 : r.get) == null ? void 0 : n.call(r, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, P = () => O() === "en", g = (e, t) => P() ? t : e, V = (e) => {
  var t, a, r;
  try {
    return (r = (a = (t = f()) == null ? void 0 : t.config) == null ? void 0 : a.get) == null ? void 0 : r.call(a, e);
  } catch {
    return;
  }
}, u = (e, t = "") => {
  if (e == null) return t;
  if (typeof e == "string") {
    const a = e.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return u(JSON.parse(a), t);
      } catch {
      }
    return a || t;
  }
  if (typeof e == "number" || typeof e == "boolean") return String(e);
  if (typeof e == "object") {
    const a = e, r = a[O()] ?? a.ar ?? a.en ?? Object.values(a).find((n) => typeof n == "string" && n);
    return typeof r == "string" && r.trim() ? r : t;
  }
  return t;
}, p = (e, t = "") => {
  const a = Array.isArray(e) ? e[0] : e, r = typeof a == "object" && a ? a.value : a;
  return r == null || r === "" ? t : String(r);
}, l = (e, t = 0) => {
  const a = Number(e);
  return e === "" || e == null || !Number.isFinite(a) ? t : a;
}, d = (e, t = !1) => e == null || e === "" ? t : e === !0 || e === "true" || e === 1 || e === "1", Z = (e) => Array.isArray(e) ? e : [], B = (e) => {
  var t, a;
  try {
    const r = (a = (t = f()) == null ? void 0 : t.money) == null ? void 0 : a.call(t, e);
    if (r) return String(r);
  } catch {
  }
  return `${Math.round(e * 100) / 100} ${g("ر.س", "SAR")}`;
};
async function tt(e, t = 1, a) {
  var r, n, o;
  await Q();
  try {
    return await ((o = (n = (r = f()) == null ? void 0 : r.cart) == null ? void 0 : n.addItem) == null ? void 0 : o.call(n, a ? { id: e, quantity: t, notes: a } : { id: e, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function at(e, t = !0) {
  var a, r, n;
  try {
    (n = t ? (a = f()) == null ? void 0 : a.success : (r = f()) == null ? void 0 : r.error) == null || n(e);
  } catch {
  }
}
const et = (e, t) => {
  var a, r, n;
  try {
    (n = (r = (a = f()) == null ? void 0 : a.event) == null ? void 0 : r.on) == null || n.call(r, e, t);
  } catch {
  }
}, rt = () => String(V("user.first_name") ?? "").trim(), k = "tw_smart_mem_v1", F = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function T() {
  try {
    return { ...F(), ...JSON.parse(localStorage.getItem(k) || "{}") };
  } catch {
    return F();
  }
}
function nt(e) {
  try {
    localStorage.setItem(k, JSON.stringify(e));
  } catch {
  }
}
function S(e) {
  const t = T();
  return e(t), nt(t), t;
}
function ot() {
  let e = !1;
  try {
    e = !sessionStorage.getItem(k), sessionStorage.setItem(k, "1");
  } catch {
  }
  return e ? S((t) => {
    t.visits += 1, t.last = Date.now();
  }) : T();
}
const A = (e, t = 1) => S((a) => {
  a.seen[e.id] = (a.seen[e.id] || 0) + t, a.prices = [...a.prices.slice(-29), e.price], e.category && (a.tags[e.category] = (a.tags[e.category] || 0) + t);
});
let j = !1;
function it() {
  j || (j = !0, et("cart::item.added", (e) => {
    var a;
    const t = Number(((a = e == null ? void 0 : e.data) == null ? void 0 : a.product_id) ?? 0);
    t && S((r) => {
      r.carted.includes(t) || (r.carted = [...r.carted.slice(-40), t]);
    });
  }));
}
const st = () => {
  const e = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || e >= 700 && e < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || e < 700 ? "mobile" : "desktop";
}, ct = (e = /* @__PURE__ */ new Date()) => {
  const t = e.getHours();
  return t >= 5 && t < 11 ? "morning" : t >= 11 && t < 15 ? "noon" : t >= 15 && t < 19 ? "evening" : t >= 19 ? "night" : "late";
}, dt = (e = /* @__PURE__ */ new Date()) => e.getDay() === 5 || e.getDay() === 6, lt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var pt = Object.defineProperty, gt = (e, t, a, r) => {
  for (var n = void 0, o = e.length - 1, s; o >= 0; o--)
    (s = e[o]) && (n = s(t, a, n) || n);
  return n && pt(t, a, n), n;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, M = /* @__PURE__ */ new Set();
function ht(e) {
  const t = ft[e];
  if (!t || M.has(t)) return t;
  M.add(t);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), t;
}
const ut = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, bt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], z = class z extends K {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), it(), ot();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var a;
      t.some((r) => r.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, a = st();
    return !!(d(t.s_hide_mobile) && a === "mobile" || d(t.s_hide_desktop) && a !== "mobile");
  }
  vars(t = "") {
    const a = this.c, r = [], n = (s, c) => {
      c !== "" && c != null && r.push(`${s}:${c}`);
    };
    d(a.s_custom_colors) && (n("--a", a.s_accent || ""), n("--a2", a.s_accent2 || ""), n("--bgc", a.s_bg || ""), n("--fgc", a.s_text || ""), n("--cardc", a.s_card || "")), n("--r", `${l(a.s_radius, 22)}px`), n("--gap", `${l(a.s_gap, 18)}px`), n("--ts", `${l(a.s_title_size, 38)}px`), n("--fs", `${l(a.s_text_size, 16)}px`), n("--pt", `${l(a.s_pad_top, 56)}px`), n("--pb", `${l(a.s_pad_bottom, 56)}px`), n("--maxw", ut[p(a.s_width, "normal")] ?? "1240px"), n("--sh", bt[Math.max(0, Math.min(5, l(a.s_shadow, 2)))]), n("--ms", `${l(a.s_anim_ms, 700)}ms`), n("--ov", String(l(a.s_overlay, 45) / 100)), a.s_bg_image && n("--bgimg", `url("${String(a.s_bg_image)}")`);
    const o = ht(p(a.s_font, "inherit"));
    return o && n("font-family", `'${o}', inherit`), r.join(";") + (t ? ";" + t : "");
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
      d(t.s_border) ? "bordered" : "",
      d(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, a = {}, r = "", n = "", o = !0) {
    if (this.hiddenNow()) return R;
    const s = this.c, c = u(s.eyebrow, a.eyebrow ?? ""), h = u(s.title, a.title ?? ""), m = u(s.subtitle, a.sub ?? ""), w = o && d(s.s_show_head, !0) && (c || h || m);
    return i`<section class="${this.cls()} ${r}" style=${this.vars(n)} id=${String(s.s_anchor || "") || R}>
      <div class="wrap">${w ? i`<header class="head">${c ? i`<span class="eyebrow">${c}</span>` : ""}${h ? i`<h2 class="title">${h}</h2>` : ""}${m ? i`<p class="sub">${m}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const a = t.filter(Boolean);
    return !a.length || !lt() || !d(this.c.s_hints, !0) ? "" : i`<aside class="hints" role="note"><b>💡 ${g("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((r) => i`<li>${r}</li>`)}</ul></aside>`;
  }
  card(t, a = {}) {
    var r;
    return i`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => A(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(r = a.badges) != null && r.length ? i`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => A(t)}>${t.name}</a>
        <div class="pr"><b>${B(t.price)}</b>${t.regular > t.price ? i`<s>${B(t.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && t.rating > 0 ? i`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? i` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? i`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? g("أضف للسلة", "Add to cart") : g("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, a = 1, r) {
    A(t, 3), await tt(t.id, a, r) ? at(g("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
z.base = L`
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
let x = z;
gt([
  U({ type: Object })
], x.prototype, "config");
var mt = Object.defineProperty, xt = (e, t, a, r) => {
  for (var n = void 0, o = e.length - 1, s; o >= 0; o--)
    (s = e[o]) && (n = s(t, a, n) || n);
  return n && mt(t, a, n), n;
};
const C = { morning: ["#ffd9a8", "#8ec5ff"], noon: ["#7cc4ff", "#cfeaff"], evening: ["#ff9a62", "#7b4fa1"], night: ["#1b2a5a", "#0b1026"], late: ["#0b1026", "#020308"] }, vt = {
  morning: ["صباح الخير", "ابدأ يومك بشيء يفرحك", "Good morning", "Start your day with something you love"],
  noon: ["يومك سعيد", "استراحة قصيرة؟ تصفّح الجديد", "Good afternoon", "Short break? See what is new"],
  evening: ["مساء الخير", "اختيارات المساء جاهزة", "Good evening", "Evening picks are ready"],
  night: ["مساء النور", "وقت هادي للتسوق براحتك", "Good evening", "A calm time to shop"],
  late: ["سهرانين؟", "المتجر صاحي معك", "Up late?", "The store is awake with you"]
}, wt = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], G = class G extends x {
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
    if (!d(t.show_hours, !0)) return null;
    const a = l(t.open_from, 9), r = l(t.open_to, 23), n = d(t.closed_friday, !1) && this.now.getDay() === 5, o = this.now.getHours() + this.now.getMinutes() / 60, s = !n && (a < r ? o >= a && o < r : o >= a || o < r), c = (h) => `${(h + 11) % 12 + 1}${h < 12 ? g(" ص", " am") : g(" م", " pm")}`;
    return { open: s, text: s ? g(`خدمة العملاء متاحة الآن حتى ${c(r)}`, `Support is online until ${c(r)}`) : g(`نرد عليك من ${c(a)}${n ? " يوم السبت" : ""}`, `We reply from ${c(a)}`) };
  }
  render() {
    const t = this.c, a = P(), r = ct(this.now), n = dt(this.now), o = Z(t.moments).find((y) => (p(y.time, "any") === "any" || p(y.time) === r) && (p(y.day, "any") === "any" || p(y.day) === "weekend" === n)), s = vt[r], c = rt(), h = o && u(o.title) || `${s[a ? 2 : 0]}${c ? a ? `, ${c}` : ` يا ${c}` : ""}`, m = o && u(o.text) || (n && d(t.weekend_line, !0) ? g("ويكند سعيد! خذ وقتك في التصفح", "Happy weekend! Take your time") : s[a ? 3 : 1]), w = o && u(o.button) || u(t.button, g("تسوّق الآن", "Shop now")), H = String(o && o.link || t.link || "/"), b = this.now.getHours() + this.now.getMinutes() / 60, $ = b >= 5.5 && b < 18.5, D = $ ? (b - 5.5) / 13 : ((b < 5.5 ? b + 24 : b) - 18.5) / 11, E = 8 + D * 84, W = 70 - Math.sin(D * Math.PI) * 55, I = d(t.custom_sky, !1), [Y, q] = I ? [String(t[`${r}_top`] || C[r][0]), String(t[`${r}_bottom`] || C[r][1])] : C[r], _ = this.support(), N = String(o && o.image || ""), J = new Intl.DateTimeFormat(a ? "en-GB" : "ar-SA-u-nu-latn", { hour: "numeric", minute: "2-digit" }).format(this.now);
    return this.shell(i`<div class="sky" style=${`--s1:${Y};--s2:${q};--h:${l(t.height, 340)}px;--st:${$ ? 0 : 1};${I && t.sky_text ? `--skyfg:${t.sky_text}` : ""}`}>
        <div class="stars"></div>${d(t.show_orb, !0) ? i`<div class="orb ${$ ? "sun" : "moon"}" style=${`--x:${document.documentElement.dir === "rtl" ? 100 - E : E}%;--y:${W}%`}></div>` : ""}
        ${N ? i`<img src=${N} alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;mix-blend-mode:luminosity" />` : ""}
        ${d(t.show_dunes, !0) ? i`<div class="dunes"></div>` : ""}
        <div class="c">
          ${d(t.show_clock, !0) ? i`<div class="clock"><span>🕰️ ${J}</span><span>${a ? this.now.toLocaleDateString("en-GB", { weekday: "long" }) : wt[this.now.getDay()]}</span>${_ ? i`<span class="open"><i class="dot ${_.open ? "" : "off"}"></i>${_.text}</span>` : ""}</div>` : ""}
          <h3>${h}</h3><p>${m}</p>
          ${w ? i`<div><a class="btn" href=${H}>${w}</a></div>` : ""}
        </div></div>`, { title: "" });
  }
};
G.styles = [x.base, L`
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
let v = G;
xt([
  X()
], v.prototype, "now");
typeof v < "u" && v.registerSallaComponent("salla-baseera-sky");
export {
  v as default
};
