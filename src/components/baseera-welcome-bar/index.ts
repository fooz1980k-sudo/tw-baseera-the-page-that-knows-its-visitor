import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, isEn, customerName, cart } from '../../shared/salla';
import { source, device, os, daypart, visitor, type Src } from '../../shared/context';
import { mem, update } from '../../shared/memory';

type R = Record<string, unknown>;
const AUTO: Partial<Record<Src | 'new' | 'returning' | 'loyal', [string, string]>> = {
  snapchat: ['👻 أهلاً بمتابعي سناب! تصفّح اختياراتنا لك', '👻 Hi Snapchat friends! Browse our picks'],
  tiktok: ['🎵 شفت الترند؟ هو هنا', '🎵 Saw the trend? It is here'],
  instagram: ['📸 الإطلالة اللي شفتها في إنستقرام بانتظارك', '📸 The look from Instagram is waiting'],
  google: ['🔍 أهلاً بك، تصفّح وقارن براحتك', '🔍 Welcome, browse and compare at your pace'],
  whatsapp: ['💬 حياك! لو احتجت مساعدة كلّمنا واتساب', '💬 Welcome! Message us anytime'],
  new: ['✨ أول زيارة؟ حياك الله', '✨ First visit? Welcome'],
  returning: ['👋 حياك من جديد', '👋 Welcome back'],
  loyal: ['💛 شكراً إنك من عملائنا الدائمين', '💛 Thank you for being a regular'],
};
/** Announcement bar that greets each visitor by where they came from, their device, time and visit history. */
export default class BaseeraWelcomeBar extends Smart {
  @state() private closed = false;
  @state() private hasCart = false;
  @state() private copied = false;
  static styles = [Smart.base, css`
    .bar { display: flex; gap: 12px; align-items: center; justify-content: center; padding: 11px 44px; min-height: 46px; background: var(--barbg, var(--A)); color: var(--barfg, #fff); font-weight: 600; font-size: 14px; position: relative; text-align: center; flex-wrap: wrap; }
    .pos-sticky { position: sticky; top: 0; z-index: 50; } .pos-float { position: fixed; z-index: 60; inset: auto 16px 16px 16px; border-radius: 18px; box-shadow: 0 20px 50px -20px #0008; max-width: 720px; margin: 0 auto; }
    .bar a { color: inherit; font-weight: 800; } .x { position: absolute; inset-inline-end: 10px; top: 50%; translate: 0 -50%; background: none; border: 0; color: inherit; font-size: 20px; cursor: pointer; opacity: .8; }
    .code { border: 1.5px dashed currentColor; padding: 3px 10px; border-radius: 9px; background: transparent; color: inherit; font: inherit; font-weight: 800; cursor: pointer; direction: ltr; letter-spacing: .1em; }
    .mq { overflow: hidden; white-space: nowrap; width: 100%; } .mq span { display: inline-block; padding-inline-start: 100%; animation: mq var(--spd, 18s) linear infinite; } @keyframes mq { to { transform: translateX(var(--mqx, 100%)); } }
    .em { font-size: 18px; }
  `];
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return;
    const id = String(this.c.s_anchor || 'bar'); const d = mem().dismissed[id] || 0;
    this.closed = bool(this.c.dismissible, true) && Date.now() - d < num(this.c.remember_days, 3) * 864e5;
    cart().then((c) => (this.hasCart = !!c && c.count > 0));
  }
  render() {
    if (this.closed || this.hiddenNow()) return nothing;
    const c = this.c; const en = isEn(); const s = source(num(c.sticky_days, 7)); const dev = device(); const dp = daypart(); const vis = visitor();
    let best: R | null = null; let score = -1;
    for (const r of list<R>(c.rules)) {
      let sc = 0; let ok = true; const chk = (v: string, hit: boolean) => { if (v && v !== 'any') { if (hit) sc++; else ok = false; } };
      chk(opt(r.src, 'any'), opt(r.src) === s.src); chk(opt(r.device, 'any'), opt(r.device) === dev || opt(r.device) === os());
      chk(opt(r.time, 'any'), opt(r.time) === dp); const v = opt(r.visitor, 'any'); chk(v, v === vis || (v === 'cart' && this.hasCart));
      if (ok && sc > score) { score = sc; best = r; }
    }
    let msg = best ? L(best.message) : ''; const emoji = best ? L(best.emoji) : '';
    if (!msg && bool(c.auto_messages, true)) {
      const name = customerName();
      if (this.hasCart && bool(c.cart_reminder, true)) msg = t('🛒 سلتك محفوظة، كمّل طلبك متى ما تبي', '🛒 Your cart is saved, check out anytime');
      else msg = (AUTO[s.src]?.[en ? 1 : 0]) || (AUTO[vis]?.[en ? 1 : 0] ?? '');
      if (name && msg) msg = msg.replace(/^(\S+)\s/, `$1 ${en ? name + ',' : 'يا ' + name + '،'} `);
    }
    if (!msg) msg = L(c.fallback);
    if (!msg) return nothing;
    const coupon = String(best?.coupon || c.coupon || ''); const link = String(best?.link || c.link || ''); const linkText = L(best?.link_text) || L(c.link_text, t('تسوّق الآن', 'Shop now'));
    const own = bool(c.custom_bar_colors, false); const bg = own ? String(best?.bg || c.bar_bg || '') : ''; const fg = own ? String(c.bar_text || '') : '';
    const pos = opt(c.position, 'static'); const mq = bool(c.marquee, false);
    const close = () => { this.closed = true; update((m) => { m.dismissed[String(c.s_anchor || 'bar')] = Date.now(); }); };
    const body = html`${emoji ? html`<span class="em">${emoji}</span>` : ''}<span>${msg}</span>
      ${coupon ? html`<button class="code" @click=${() => { navigator.clipboard?.writeText(coupon); this.copied = true; setTimeout(() => (this.copied = false), 1500); }}>${this.copied ? '✓' : coupon}</button>` : ''}
      ${link ? html`<a href=${link}>${linkText} ${en ? '→' : '←'}</a>` : ''}`;
    return html`<div class="bar pos-${pos}" role="status" style=${this.vars(`${bg ? `--barbg:${bg};` : ''}${fg ? `--barfg:${fg};` : ''}--spd:${num(c.speed, 18)}s;--mqx:${document.documentElement.dir === 'ltr' ? '-100%' : '100%'}`)}>
      ${mq ? html`<div class="mq"><span>${body}</span></div>` : body}
      ${bool(c.dismissible, true) ? html`<button class="x" aria-label=${t('إغلاق', 'Close')} @click=${close}>×</button>` : ''}</div>`;
  }
}
