import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, isEn, money, smart, customerName, storeName, cart, type Prod } from '../../shared/salla';
import { source, device, os, daypart, visitor, today, type Src } from '../../shared/context';
import { detect, OCC, type Occ } from '../../shared/seasons';
import { rank } from '../../shared/memory';

type V = Record<string, unknown>;
const SRC_COPY: Record<string, [string, string, string, string, string, string]> = {
  snapchat: ['👻 أهلاً بمتابعي سناب', 'اللي شفته في سناب… صار بين يديك', 'اختيارات متابعينا جاهزة للطلب بخطوة وحدة', '👻 Hello Snapchat friends', 'What you saw on Snap is one tap away', 'Our followers’ picks, ready to order'],
  tiktok: ['🎵 جاي من تيك توك؟', 'الترند اللي شفته… موجود هنا', 'شوف القطع اللي يتكلمون عنها واطلبها قبل تخلص', '🎵 Came from TikTok?', 'The trend you saw is right here', 'See the pieces everyone talks about'],
  instagram: ['📸 من إنستقرام لك', 'الإطلالة اللي عجبتك بانتظارك', 'نفس القطع اللي شفتها في الصور، بجودة تشوفها بعينك', '📸 From Instagram to you', 'The look you loved is waiting', 'The same pieces from our posts'],
  google: ['🔍 وصلت للمكان الصح', 'اللي تبحث عنه… لقيته', 'تصفّح اختياراتنا وقارن براحتك', '🔍 You found the right place', 'What you searched for, found', 'Browse and compare at your pace'],
  x: ['أهلاً بمتابعينا في إكس', 'من التغريدة إلى بابك', 'اطلب اللي شفته عندنا بخطوات بسيطة', 'Hello from X', 'From the post to your door', 'Order what you saw in a few steps'],
  whatsapp: ['💬 وصلك الرابط من واتساب؟', 'حياك، هذي اختياراتنا لك', 'تصفّح بهدوء، ولو احتجت شي كلّمنا', '💬 Got our link on WhatsApp?', 'Welcome, here are our picks', 'Browse calmly and message us anytime'],
  facebook: ['أهلاً بمتابعي فيسبوك', 'اللي شفته في الإعلان موجود هنا', 'اطلبه الحين بخطوات بسيطة', 'Hello Facebook friends', 'What you saw in the ad is here', 'Order it now in a few steps'],
  youtube: ['▶️ جاي من يوتيوب؟', 'شفته في الفيديو… جربه بنفسك', 'كل المنتجات اللي ظهرت بين يديك', '▶️ From YouTube?', 'Saw it in the video? Try it yourself', 'Everything from the video, here'],
  email: ['📩 أهلاً بمشتركينا', 'جديدنا وصلك أول', 'اختيارات خاصة لمشتركي النشرة', '📩 Hello subscribers', 'Our latest, first for you', 'Picks for our newsletter readers'],
};
const DP: Record<string, [string, string]> = { morning: ['صباح الخير ☀️', 'Good morning ☀️'], noon: ['يومك سعيد 🌤️', 'Good afternoon 🌤️'], evening: ['مساء الخير 🌇', 'Good evening 🌇'], night: ['مساء النور 🌙', 'Good evening 🌙'], late: ['سهرانين؟ 🌌', 'Up late? 🌌'] };
const SEASON_COPY: Partial<Record<Occ, [string, string, string, string]>> = {
  ramadan: ['رمضان كريم', 'تجهيزات رمضان كلها في مكان واحد', 'Ramadan Kareem', 'Everything for Ramadan in one place'],
  eid_fitr: ['عيدكم مبارك', 'كمّل فرحة العيد بإطلالة تليق', 'Eid Mubarak', 'Complete your Eid with the perfect look'],
  eid_adha: ['عيد أضحى مبارك', 'أجمل ما يليق بأيام العيد', 'Eid al-Adha Mubarak', 'The finest for the Eid days'],
  national: ['اليوم الوطني 🇸🇦', 'فخرنا أخضر… واختياراتنا كذلك', 'Saudi National Day 🇸🇦', 'Proud and green, like our picks'],
  founding: ['يوم التأسيس', 'من إرثنا… لأيامنا', 'Founding Day', 'From our heritage to today'],
  white_friday: ['الجمعة البيضاء', 'أقوى العروض بدأت', 'White Friday', 'The biggest deals are on'],
  payday: ['نزل الراتب؟ 🎉', 'وقت تدلّل نفسك', 'Payday 🎉', 'Time to treat yourself'],
};
const SRC_AR: Record<string, [string, string]> = { snapchat: ['سناب شات', 'Snapchat'], tiktok: ['تيك توك', 'TikTok'], instagram: ['إنستقرام', 'Instagram'], google: ['قوقل', 'Google'], x: ['إكس', 'X'], whatsapp: ['واتساب', 'WhatsApp'], facebook: ['فيسبوك', 'Facebook'], youtube: ['يوتيوب', 'YouTube'], email: ['البريد', 'Email'], direct: ['زيارة مباشرة', 'Direct visit'], other: ['رابط خارجي', 'External link'] };

/** Adaptive hero: picks the headline, image and offer for each visitor from real signals (source, device, time, season, visit history, cart). */
export default class BaseeraHero extends Smart {
  @state() private prods: Prod[] = [];
  @state() private typed = 0;
  @state() private hasCart = false;
  @state() private copied = false;
  private timer = 0;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return;
    if (bool(this.c.show_products, true)) smart(this.c.products, opt(this.c.auto_source, 'best_selling'), num(this.c.limit, 3)).then((r) => { this.prods = rank(r.items.filter((p) => !bool(this.c.hide_oos, true) || p.available), bool(this.c.personalize, true)); });
    else smart(this.c.products, opt(this.c.auto_source, 'best_selling'), 1).then((r) => { this.prods = r.items; });
    cart().then((c) => { this.hasCart = !!c && c.count > 0; });
    this.typed = 0; clearInterval(this.timer);
    if (bool(this.c.typewriter, true) && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.timer = window.setInterval(() => { this.typed++; if (this.typed > 200) clearInterval(this.timer); }, 45);
    else this.typed = 999;
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.timer); }
  /** Which merchant variant fits this visitor best (every rule it sets must match; more matched rules + priority wins). */
  private pick(ctx: { src: Src; raw: string; campaign: string; dev: string; os: string; dp: string; season: Occ[]; vis: string }) {
    let best: V | null = null; let score = -1;
    for (const v of list<V>(this.c.variants)) {
      let s = 0; let ok = true;
      const chk = (val: string, hit: boolean) => { if (val && val !== 'any') { if (hit) s += 10; else ok = false; } };
      const src = opt(v.src, 'any'); const custom = L(v.src_custom).toLowerCase();
      chk(src, src === ctx.src); if (custom) { if (ctx.raw.includes(custom) || ctx.campaign.includes(custom)) s += 12; else ok = false; }
      const dv = opt(v.device, 'any'); chk(dv, dv === ctx.dev || dv === ctx.os);
      const dp = opt(v.time, 'any'); chk(dp, dp === ctx.dp);
      const se = opt(v.season, 'any'); chk(se, ctx.season.includes(se as Occ));
      const vi = opt(v.visitor, 'any'); chk(vi, vi === ctx.vis || (vi === 'cart' && this.hasCart));
      if (ok && s + num(v.priority, 0) > score) { score = s + num(v.priority, 0); best = v; }
    }
    return best;
  }
  render() {
    const c = this.c; const en = isEn();
    const s = source(num(c.sticky_days, 7)); const dev = device(); const dp = daypart(); const vis = visitor();
    const now = detect(today(), null, {}); const season = now.active.map((x) => x.id);
    const v = this.pick({ src: s.src, raw: s.raw, campaign: s.campaign, dev, os: os(), dp, season, vis }) ?? {};
    const mode = opt(c.smart_mode, 'full'); const name = customerName();
    const reasons: string[] = [];
    let eb = L(v.eyebrow) || L(c.eyebrow); let ti = L(v.title) || L(c.title); let su = L(v.subtitle) || L(c.subtitle);
    if (!Object.keys(v).length && mode !== 'off') {
      const sc = season.map((x) => SEASON_COPY[x]).find(Boolean); const so = SRC_COPY[s.src];
      const greet = name ? (en ? `${DP[dp][1].replace(/ .+$/, '')} ${name}` : `${DP[dp][0].split(' ')[0]} ${DP[dp][0].split(' ')[1]} يا ${name}`) : DP[dp][en ? 1 : 0];
      if (mode === 'full' && sc && bool(c.auto_season, true)) { eb = `${OCC[season[0]].emoji} ${sc[en ? 2 : 0]}`; ti = ti && !bool(c.override_title, true) ? ti : sc[en ? 3 : 1]; }
      else if (mode === 'full' && so) { eb = so[en ? 3 : 0]; if (bool(c.override_title, true) || !ti) { ti = so[en ? 4 : 1]; su = so[en ? 5 : 2]; } }
      else if (mode === 'full' && vis !== 'new' && !ti) { ti = en ? `Welcome back${name ? ', ' + name : ''}` : `حياك من جديد${name ? ' يا ' + name : ''}`; }
      if (!eb) eb = vis === 'new' ? (en ? `Welcome to ${storeName() || 'our store'}` : `أهلاً بك في ${storeName() || 'متجرنا'}`) : greet;
    }
    ti ||= en ? 'Picked for you, today' : 'اختيارات تليق بك… اليوم';
    if (s.src !== 'direct') reasons.push((en ? 'Visiting from ' : 'قادم من ') + (SRC_AR[s.src]?.[en ? 1 : 0] ?? s.raw));
    if (season[0]) reasons.push(OCC[season[0]].emoji + ' ' + OCC[season[0]][en ? 'en' : 'ar']);
    reasons.push(dev === 'mobile' ? t('📱 جوال', '📱 Mobile') : t('🖥️ كمبيوتر', '🖥️ Desktop'));
    if (vis !== 'new') reasons.push(t('زيارة عائدة', 'Returning visit'));
    const mob = dev === 'mobile';
    const img = String((mob && (v.image_m || c.image_m)) || v.image || c.image || this.prods[0]?.image || '');
    const btn = L(v.button) || L(c.button, t('تسوّق الآن', 'Shop now')); const link = String(v.link || c.link || this.prods[0]?.url || '/');
    const btn2 = L(v.button2) || L(c.button2); const link2 = String(v.link2 || c.link2 || '');
    const coupon = String(v.coupon || c.coupon || '');
    const lay = opt(c.layout, 'overlay'); const shown = this.typed >= ti.length ? ti : ti.slice(0, this.typed);
    const acc = String(v.accent || '');
    return this.shell(html`
      ${this.hints([!list(c.variants).length && t('لم تضف نسخاً مخصصة بعد؛ العنصر يعمل الآن بنصوص ذكية تلقائية لكل مصدر وموسم. أضف «نسخة» لتتحكم بها.', 'No variants yet: smart built-in copy is used for each source and season.'),
        !c.image && t('لا توجد صورة؛ نستخدم صورة أول منتج من متجرك تلقائياً.', 'No image set: the first store product image is used.'),
        t('جرّب الآن: أضف ?utm_source=snapchat أو ?tw_date=2027-02-10 لرابط المعاينة.', 'Try ?utm_source=snapchat or ?tw_date=2027-02-10 on the preview URL.')])}
      <div class="hero" style=${`--h:${num(c.height, 78)}vh;--ov2:${num(c.overlay, 50) / 100};--ts2:${num(c.headline_size, 60)}px;${acc ? `--a:${acc};` : ''}`}>
        ${img ? html`<div class="media"><img src=${img} alt="" fetchpriority="high" /></div>` : ''}
        <div class="txt">
          ${eb ? html`<span class="eb">${eb}</span>` : ''}
          <h1>${shown}${this.typed < ti.length ? html`<span class="cur"></span>` : ''}</h1>
          ${su ? html`<p class="lead">${su}</p>` : ''}
          ${coupon && bool(c.show_coupon, true) ? html`<button class="cp" @click=${() => { navigator.clipboard?.writeText(coupon); this.copied = true; setTimeout(() => (this.copied = false), 1800); }}>${t('كود الخصم', 'Code')} <code>${coupon}</code><span>${this.copied ? t('تم النسخ ✓', 'Copied ✓') : t('انسخ', 'Copy')}</span></button>` : ''}
          <div class="cta"><a class="btn" href=${link}>${btn}</a>${btn2 ? html`<a class="btn ghost" href=${link2 || '#'}>${btn2}</a>` : ''}</div>
          ${bool(c.show_products, true) && this.prods.length ? html`<div class="mini">${this.prods.slice(0, num(c.limit, 3)).map((p) => html`<a href=${p.url}><img src=${p.image} alt="" /><div><span>${p.name}</span><b>${money(p.price)}</b></div></a>`)}</div>` : ''}
          ${bool(c.show_reason, false) ? html`<div class="why">${reasons.map((r) => html`<i>${r}</i>`)}</div>` : ''}
        </div>
      </div>`, { eyebrow: '', title: '', sub: '' }, `lay-${lay} ${bool(c.kenburns, true) ? 'kb' : ''} ${opt(c.s_width, 'normal') === 'full' ? 'full' : ''}`, `--dir:${document.documentElement.dir === 'ltr' ? '90deg' : '270deg'}`, false);
  }
}
