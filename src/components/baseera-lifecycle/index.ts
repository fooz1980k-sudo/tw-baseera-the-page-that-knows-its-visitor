import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, cart, byIds, smart, customerName, storeName, type Prod, type Cart } from '../../shared/salla';
import { mem } from '../../shared/memory';
import { inEditor } from '../../shared/context';

type Stage = 'new' | 'returning' | 'cart' | 'loyal';
const DEF: Record<Stage, [string, string, string, string, string, string]> = {
  new: ['✨ أول زيارة', 'حياك في {store}', 'خذ جولة، وهذي أشياء يحبها عملاؤنا', '✨ First visit', 'Welcome to {store}', 'Take a tour, here is what our customers love'],
  returning: ['👋 رجعت لنا', 'حياك من جديد{name}', 'هذي المنتجات اللي شفتها آخر مرة', '👋 You are back', 'Welcome back{name}', 'Here is what you looked at last time'],
  cart: ['🛒 سلتك بانتظارك', 'باقي خطوة وتكون لك', 'منتجاتك محفوظة في السلة', '🛒 Your cart is waiting', 'One step left', 'Your items are saved in the cart'],
  loyal: ['💛 من أهل البيت', 'زيارتك رقم {visits}… شكراً لك{name}', 'وجودك يفرحنا، وهذا شي يليق بك', '💛 One of us', 'Visit number {visits}, thank you{name}', 'Glad to see you again'],
};
/** One block, four moments: it knows if this is a first visit, a return, a waiting cart or a loyal visitor (all from this browser and the real cart) and speaks to each. */
export default class BaseeraLifecycle extends Smart {
  @state() private stage: Stage = 'new';
  @state() private prods: Prod[] = [];
  @state() private cartInfo: Cart | null = null;
  @state() private copied = false;
  private seq = 0;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config')) this.load(); }
  private async load() {
    const n = ++this.seq; const c = this.c; const m = mem(); const crt = await cart();
    let st: Stage = m.visits >= num(c.loyal_after, 4) ? 'loyal' : m.visits > 1 ? 'returning' : 'new';
    if (crt && crt.count > 0 && bool(c.cart_stage, true)) st = 'cart';
    const force = opt(c.preview_stage, 'auto'); if (force !== 'auto' && inEditor()) st = force as Stage;
    let p: Prod[] = [];
    if (st === 'cart' && crt) p = await byIds(crt.ids.slice(0, 5));
    else if (st === 'returning' || st === 'loyal') p = await byIds(Object.entries(m.seen).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k]) => Number(k)));
    if (!p.length) p = (await smart(c.products, opt(c.auto_source, 'best_selling'), 5)).items;
    if (n === this.seq) { this.stage = st; this.prods = p; this.cartInfo = crt; }
  }
  render() {
    const c = this.c; const st = this.stage; const d = DEF[st]; const en = t('a', 'b') === 'b'; const name = customerName(); const m = mem();
    const fill = (s: string) => s.replace('{store}', storeName() || t('متجرنا', 'our store')).replace('{name}', name ? (en ? `, ${name}` : ` يا ${name}`) : '').replace('{visits}', String(m.visits));
    const eb = L(c[`${st}_eyebrow`]) || d[en ? 3 : 0]; const ti = fill(L(c[`${st}_title`]) || d[en ? 4 : 1]); const tx = fill(L(c[`${st}_text`]) || d[en ? 5 : 2]);
    const coupon = String(c[`${st}_coupon`] || ''); const btn = L(c[`${st}_button`]) || (st === 'cart' ? t('أكمل الطلب', 'Checkout') : t('تسوّق الآن', 'Shop now'));
    const link = String(c[`${st}_link`] || (st === 'cart' ? '/cart' : '/'));
    return this.shell(html`
      ${this.hints([t('للمعاينة: غيّر «اعرض المرحلة» لتشوف كل حالة.', 'Use «Preview stage» to see each state.')])}
      <div class="panel box"><div>
        <span class="stage">${eb}</span><h3>${ti}</h3><p>${tx}</p>
        ${st === 'cart' && this.cartInfo ? html`<div class="sum"><span>${t('عدد المنتجات', 'Items')}<b>${this.cartInfo.count}</b></span><span>${t('المجموع', 'Subtotal')}<b>${money(this.cartInfo.total)}</b></span></div>` : ''}
        <div class="acts">${coupon ? html`<button class="cp" @click=${() => { navigator.clipboard?.writeText(coupon); this.copied = true; }}>${t('كودك', 'Your code')} <code>${coupon}</code> ${this.copied ? '✓' : ''}</button>` : ''}<a class="btn" href=${link}>${btn}</a></div>
      </div>
      ${bool(c.show_products, true) && this.prods.length ? html`<div class="stack">${this.prods.map((p) => html`<a href=${p.url} title=${p.name}><img src=${p.image} alt=${p.name} loading="lazy" /></a>`)}</div>` : ''}
      </div>`, { title: '' });
  }
}
