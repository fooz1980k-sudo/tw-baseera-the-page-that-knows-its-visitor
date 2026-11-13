import { LitElement as it, nothing as C, html as c, css as J } from "lit";
import { property as nt, state as G } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, K = async () => {
  var r, t;
  try {
    await ((t = (r = f()) == null ? void 0 : r.onReady) == null ? void 0 : t.call(r));
  } catch {
  }
}, X = () => {
  var r, t, e, i, a;
  try {
    const n = ((t = (r = f()) == null ? void 0 : r.lang) == null ? void 0 : t.locale) ?? ((a = (i = (e = f()) == null ? void 0 : e.config) == null ? void 0 : i.get) == null ? void 0 : a.call(i, "user.language_code"));
    if (typeof n == "string" && n) return n.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, V = () => X() === "en", x = (r, t) => V() ? t : r, ot = (r) => {
  var t, e, i;
  try {
    return (i = (e = (t = f()) == null ? void 0 : t.config) == null ? void 0 : e.get) == null ? void 0 : i.call(e, r);
  } catch {
    return;
  }
}, b = (r, t = "") => {
  if (r == null) return t;
  if (typeof r == "string") {
    const e = r.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return b(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof r == "number" || typeof r == "boolean") return String(r);
  if (typeof r == "object") {
    const e = r, i = e[X()] ?? e.ar ?? e.en ?? Object.values(e).find((a) => typeof a == "string" && a);
    return typeof i == "string" && i.trim() ? i : t;
  }
  return t;
}, p = (r, t = "") => {
  const e = Array.isArray(r) ? r[0] : r, i = typeof e == "object" && e ? e.value : e;
  return i == null || i === "" ? t : String(i);
}, u = (r, t = 0) => {
  const e = Number(r);
  return r === "" || r == null || !Number.isFinite(e) ? t : e;
}, h = (r, t = !1) => r == null || r === "" ? t : r === !0 || r === "true" || r === 1 || r === "1", st = (r) => Array.isArray(r) ? r : [], O = (r) => {
  const t = typeof r == "object" && r ? r.amount : r, e = Number(t);
  return Number.isFinite(e) ? e : 0;
}, M = (r) => {
  var t, e;
  try {
    const i = (e = (t = f()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, r);
    if (i) return String(i);
  } catch {
  }
  return `${Math.round(r * 100) / 100} ${x("ر.س", "SAR")}`;
};
async function ct(r, t = 1, e) {
  var i, a, n;
  await K();
  try {
    return await ((n = (a = (i = f()) == null ? void 0 : i.cart) == null ? void 0 : a.addItem) == null ? void 0 : n.call(a, e ? { id: r, quantity: t, notes: e } : { id: r, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function lt(r, t = !0) {
  var e, i, a;
  try {
    (a = t ? (e = f()) == null ? void 0 : e.success : (i = f()) == null ? void 0 : i.error) == null || a(r);
  } catch {
  }
}
async function dt() {
  var r, t, e, i, a, n, l, o;
  await K();
  try {
    const g = await ((l = ((t = (r = f()) == null ? void 0 : r.cart) == null ? void 0 : t.details) ?? ((a = (i = (e = f()) == null ? void 0 : e.cart) == null ? void 0 : i.api) == null ? void 0 : a.details)) == null ? void 0 : l.call((n = f()) == null ? void 0 : n.cart, null)), s = ((o = g == null ? void 0 : g.data) == null ? void 0 : o.cart) ?? (g == null ? void 0 : g.data) ?? g;
    if (!s) return null;
    const v = Array.isArray(s.items) ? s.items : [];
    return { total: O(s.sub_total ?? s.total), count: v.reduce((m, _) => m + O(_.quantity || 1), 0), ids: v.map((m) => Number(m.product_id ?? m.id)) };
  } catch {
    return null;
  }
}
const pt = (r, t) => {
  var e, i, a;
  try {
    (a = (i = (e = f()) == null ? void 0 : e.event) == null ? void 0 : i.on) == null || a.call(i, r, t);
  } catch {
  }
}, gt = () => String(ot("user.first_name") ?? "").trim(), S = "tw_smart_mem_v1", W = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function k() {
  try {
    return { ...W(), ...JSON.parse(localStorage.getItem(S) || "{}") };
  } catch {
    return W();
  }
}
function ut(r) {
  try {
    localStorage.setItem(S, JSON.stringify(r));
  } catch {
  }
}
function $(r) {
  const t = k();
  return r(t), ut(t), t;
}
function ft() {
  let r = !1;
  try {
    r = !sessionStorage.getItem(S), sessionStorage.setItem(S, "1");
  } catch {
  }
  return r ? $((t) => {
    t.visits += 1, t.last = Date.now();
  }) : k();
}
const F = (r, t = 1) => $((e) => {
  e.seen[r.id] = (e.seen[r.id] || 0) + t, e.prices = [...e.prices.slice(-29), r.price], r.category && (e.tags[r.category] = (e.tags[r.category] || 0) + t);
});
let U = !1;
function ht() {
  U || (U = !0, pt("cart::item.added", (r) => {
    var e;
    const t = Number(((e = r == null ? void 0 : r.data) == null ? void 0 : e.product_id) ?? 0);
    t && $((i) => {
      i.carted.includes(t) || (i.carted = [...i.carted.slice(-40), t]);
    });
  }));
}
const bt = [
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
function mt() {
  const r = new URLSearchParams(location.search);
  let t = (r.get("utm_source") || r.get("source") || r.get("ref") || "").toLowerCase();
  t || (r.get("ScCid") || r.get("sccid") ? t = "snapchat" : r.get("ttclid") ? t = "tiktok" : r.get("gclid") ? t = "google" : r.get("fbclid") ? t = "facebook" : r.get("twclid") && (t = "x"));
  const e = navigator.userAgent;
  if (t || (/Snapchat/i.test(e) ? t = "snapchat" : /musical_ly|TikTok|BytedanceWebview/i.test(e) ? t = "tiktok" : /Instagram/i.test(e) ? t = "instagram" : /FBAN|FBAV/i.test(e) ? t = "facebook" : /Twitter/i.test(e) && (t = "x")), !t && document.referrer)
    try {
      const a = new URL(document.referrer).hostname;
      a !== location.hostname && (t = a);
    } catch {
    }
  const i = bt.find(([a]) => a.test(t));
  return { src: t ? i ? i[1] : "other" : "direct", raw: t, campaign: (r.get("utm_campaign") || "").toLowerCase() };
}
function xt(r = 7) {
  const t = mt(), e = k(), i = Date.now() - (e.last || 0) > r * 864e5;
  t.src !== "direct" && $((n) => {
    n.srcLast = t.src, (!n.srcFirst || i) && (n.srcFirst = t.src);
  });
  const a = r > 0 && !i ? e.srcLast : "";
  return { ...t, src: t.src !== "direct" ? t.src : a || "direct", first: e.srcFirst || t.src };
}
const Q = () => {
  const r = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || r >= 700 && r < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || r < 700 ? "mobile" : "desktop";
}, vt = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "ios" : /Android/i.test(navigator.userAgent) ? "android" : "other", wt = (r = /* @__PURE__ */ new Date()) => {
  const t = r.getHours();
  return t >= 5 && t < 11 ? "morning" : t >= 11 && t < 15 ? "noon" : t >= 15 && t < 19 ? "evening" : t >= 19 ? "night" : "late";
}, yt = (r = 4) => {
  const t = k().visits;
  return t <= 1 ? "new" : t >= r ? "loyal" : "returning";
}, kt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var $t = Object.defineProperty, _t = (r, t, e, i) => {
  for (var a = void 0, n = r.length - 1, l; n >= 0; n--)
    (l = r[n]) && (a = l(t, e, a) || a);
  return a && $t(t, e, a), a;
};
const At = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, H = /* @__PURE__ */ new Set();
function Ct(r) {
  const t = At[r];
  if (!t || H.has(t)) return t;
  H.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const St = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, zt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], D = class D extends it {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), ht(), ft();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((i) => i.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's schedule or device rule? */
  hiddenNow() {
    const t = this.c, e = Date.now(), i = Date.parse(String(t.s_from || "")), a = Date.parse(String(t.s_to || ""));
    if (Number.isFinite(i) && e < i || Number.isFinite(a) && e > a) return !0;
    const n = Q();
    return !!(h(t.s_hide_mobile) && n === "mobile" || h(t.s_hide_desktop) && n !== "mobile");
  }
  vars(t = "") {
    const e = this.c, i = [], a = (l, o) => {
      o !== "" && o != null && i.push(`${l}:${o}`);
    };
    a("--a", e.s_accent || ""), a("--a2", e.s_accent2 || ""), a("--bgc", e.s_bg || ""), a("--fgc", e.s_text || ""), a("--cardc", e.s_card || ""), a("--r", `${u(e.s_radius, 22)}px`), a("--gap", `${u(e.s_gap, 18)}px`), a("--ts", `${u(e.s_title_size, 38)}px`), a("--fs", `${u(e.s_text_size, 16)}px`), a("--pt", `${u(e.s_pad_top, 56)}px`), a("--pb", `${u(e.s_pad_bottom, 56)}px`), a("--maxw", St[p(e.s_width, "normal")] ?? "1240px"), a("--sh", zt[Math.max(0, Math.min(5, u(e.s_shadow, 2)))]), a("--ms", `${u(e.s_anim_ms, 700)}ms`), a("--ov", String(u(e.s_overlay, 45) / 100)), e.s_bg_image && a("--bgimg", `url("${String(e.s_bg_image)}")`);
    const n = Ct(p(e.s_font, "inherit"));
    return n && a("font-family", `'${n}', inherit`), i.join(";") + (t ? ";" + t : "");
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
      h(t.s_border) ? "bordered" : "",
      h(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, i = "", a = "", n = !0) {
    if (this.hiddenNow()) return C;
    const l = this.c, o = b(l.eyebrow, e.eyebrow ?? ""), g = b(l.title, e.title ?? ""), s = b(l.subtitle, e.sub ?? ""), v = n && h(l.s_show_head, !0) && (o || g || s);
    return c`<section class="${this.cls()} ${i}" style=${this.vars(a)} id=${String(l.s_anchor || "") || C}>
      <div class="wrap">${v ? c`<header class="head">${o ? c`<span class="eyebrow">${o}</span>` : ""}${g ? c`<h2 class="title">${g}</h2>` : ""}${s ? c`<p class="sub">${s}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !kt() || !h(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${x("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((i) => c`<li>${i}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var i;
    return c`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => F(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(i = e.badges) != null && i.length ? c`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => F(t)}>${t.name}</a>
        <div class="pr"><b>${M(t.price)}</b>${t.regular > t.price ? c`<s>${M(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? c`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? c` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? c`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? x("أضف للسلة", "Add to cart") : x("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, i) {
    F(t, 3), await ct(t.id, e, i) ? lt(x("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
D.base = J`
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
let y = D;
_t([
  nt({ type: Object })
], y.prototype, "config");
var Nt = Object.defineProperty, I = (r, t, e, i) => {
  for (var a = void 0, n = r.length - 1, l; n >= 0; n--)
    (l = r[n]) && (a = l(t, e, a) || a);
  return a && Nt(t, e, a), a;
};
const Y = {
  snapchat: ["👻 أهلاً بمتابعي سناب! تصفّح اختياراتنا لك", "👻 Hi Snapchat friends! Browse our picks"],
  tiktok: ["🎵 شفت الترند؟ هو هنا", "🎵 Saw the trend? It is here"],
  instagram: ["📸 الإطلالة اللي شفتها في إنستقرام بانتظارك", "📸 The look from Instagram is waiting"],
  google: ["🔍 أهلاً بك، تصفّح وقارن براحتك", "🔍 Welcome, browse and compare at your pace"],
  whatsapp: ["💬 حياك! لو احتجت مساعدة كلّمنا واتساب", "💬 Welcome! Message us anytime"],
  new: ["✨ أول زيارة؟ حياك الله", "✨ First visit? Welcome"],
  returning: ["👋 حياك من جديد", "👋 Welcome back"],
  loyal: ["💛 شكراً إنك من عملائنا الدائمين", "💛 Thank you for being a regular"]
}, E = class E extends y {
  constructor() {
    super(...arguments), this.closed = !1, this.hasCart = !1, this.copied = !1;
  }
  willUpdate(t) {
    if (!t.has("config")) return;
    const e = String(this.c.s_anchor || "bar"), i = k().dismissed[e] || 0;
    this.closed = h(this.c.dismissible, !0) && Date.now() - i < u(this.c.remember_days, 3) * 864e5, dt().then((a) => this.hasCart = !!a && a.count > 0);
  }
  render() {
    var q, B;
    if (this.closed || this.hiddenNow()) return C;
    const t = this.c, e = V(), i = xt(u(t.sticky_days, 7)), a = Q(), n = wt(), l = yt();
    let o = null, g = -1;
    for (const d of st(t.rules)) {
      let z = 0, T = !0;
      const A = (P, at) => {
        P && P !== "any" && (at ? z++ : T = !1);
      };
      A(p(d.src, "any"), p(d.src) === i.src), A(p(d.device, "any"), p(d.device) === a || p(d.device) === vt()), A(p(d.time, "any"), p(d.time) === n);
      const N = p(d.visitor, "any");
      A(N, N === l || N === "cart" && this.hasCart), T && z > g && (g = z, o = d);
    }
    let s = o ? b(o.message) : "";
    const v = o ? b(o.emoji) : "";
    if (!s && h(t.auto_messages, !0)) {
      const d = gt();
      this.hasCart && h(t.cart_reminder, !0) ? s = x("🛒 سلتك محفوظة، كمّل طلبك متى ما تبي", "🛒 Your cart is saved, check out anytime") : s = ((q = Y[i.src]) == null ? void 0 : q[e ? 1 : 0]) || (((B = Y[l]) == null ? void 0 : B[e ? 1 : 0]) ?? ""), d && s && (s = s.replace(/^(\S+)\s/, `$1 ${e ? d + "," : "يا " + d + "،"} `));
    }
    if (s || (s = b(t.fallback)), !s) return C;
    const m = String((o == null ? void 0 : o.coupon) || t.coupon || ""), _ = String((o == null ? void 0 : o.link) || t.link || ""), Z = b(o == null ? void 0 : o.link_text) || b(t.link_text, x("تسوّق الآن", "Shop now")), R = String((o == null ? void 0 : o.bg) || t.bar_bg || ""), j = String(t.bar_text || ""), tt = p(t.position, "static"), et = h(t.marquee, !1), rt = () => {
      this.closed = !0, $((d) => {
        d.dismissed[String(t.s_anchor || "bar")] = Date.now();
      });
    }, L = c`${v ? c`<span class="em">${v}</span>` : ""}<span>${s}</span>
      ${m ? c`<button class="code" @click=${() => {
      var d;
      (d = navigator.clipboard) == null || d.writeText(m), this.copied = !0, setTimeout(() => this.copied = !1, 1500);
    }}>${this.copied ? "✓" : m}</button>` : ""}
      ${_ ? c`<a href=${_}>${Z} ${e ? "→" : "←"}</a>` : ""}`;
    return c`<div class="bar pos-${tt}" role="status" style=${this.vars(`${R ? `--barbg:${R};` : ""}${j ? `--barfg:${j};` : ""}--spd:${u(t.speed, 18)}s;--mqx:${document.documentElement.dir === "ltr" ? "-100%" : "100%"}`)}>
      ${et ? c`<div class="mq"><span>${L}</span></div>` : L}
      ${h(t.dismissible, !0) ? c`<button class="x" aria-label=${x("إغلاق", "Close")} @click=${rt}>×</button>` : ""}</div>`;
  }
};
E.styles = [y.base, J`
    .bar { display: flex; gap: 12px; align-items: center; justify-content: center; padding: 11px 44px; min-height: 46px; background: var(--barbg, var(--A)); color: var(--barfg, #fff); font-weight: 600; font-size: 14px; position: relative; text-align: center; flex-wrap: wrap; }
    .pos-sticky { position: sticky; top: 0; z-index: 50; } .pos-float { position: fixed; z-index: 60; inset: auto 16px 16px 16px; border-radius: 18px; box-shadow: 0 20px 50px -20px #0008; max-width: 720px; margin: 0 auto; }
    .bar a { color: inherit; font-weight: 800; } .x { position: absolute; inset-inline-end: 10px; top: 50%; translate: 0 -50%; background: none; border: 0; color: inherit; font-size: 20px; cursor: pointer; opacity: .8; }
    .code { border: 1.5px dashed currentColor; padding: 3px 10px; border-radius: 9px; background: transparent; color: inherit; font: inherit; font-weight: 800; cursor: pointer; direction: ltr; letter-spacing: .1em; }
    .mq { overflow: hidden; white-space: nowrap; width: 100%; } .mq span { display: inline-block; padding-inline-start: 100%; animation: mq var(--spd, 18s) linear infinite; } @keyframes mq { to { transform: translateX(var(--mqx, 100%)); } }
    .em { font-size: 18px; }
  `];
let w = E;
I([
  G()
], w.prototype, "closed");
I([
  G()
], w.prototype, "hasCart");
I([
  G()
], w.prototype, "copied");
typeof w < "u" && w.registerSallaComponent("salla-baseera-welcome-bar");
export {
  w as default
};
