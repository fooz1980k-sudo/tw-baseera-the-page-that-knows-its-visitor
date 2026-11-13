import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, smart, ids, byIds, type Prod } from '../../shared/salla';
import { source, device, daypart, visitor } from '../../shared/context';
import { rank, mem, affinity } from '../../shared/memory';

type R = Record<string, unknown>;
/** «Picked for you»: a product shelf that changes with the visitor (rules by source, time, device, visit) and re-orders itself by what this shopper actually looked at. */
export default class BaseeraForYou extends Smart {
  @state() private items: Prod[] | null = null;
  @state() private why = '';
  @state() private auto = false;
  @state() private tab = 0;
  private seq = 0;
  static styles = [Smart.base, css`
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; } .al-center .tabs { justify-content: center; }
    .why { display: inline-flex; gap: 8px; align-items: center; font-size: 13px; padding: 6px 12px; border-radius: 999px; background: color-mix(in srgb, var(--A) 12%, transparent); color: var(--A); margin-bottom: 16px; font-weight: 700; }
    .th-dark .why, .th-midnight .why, .th-accent .why { color: inherit; }
    .reason { font-size: 12px; opacity: .7; }
  `];
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config')) this.load(); }
  private async load() {
    const n = ++this.seq; const c = this.c; const s = source(); const dev = device(); const dp = daypart(); const vis = visitor();
    let rule: R | null = null; let score = -1;
    for (const r of list<R>(c.rules)) {
      let sc = 0; let ok = true; const chk = (v: string, hit: boolean) => { if (v && v !== 'any') { if (hit) sc++; else ok = false; } };
      chk(opt(r.src, 'any'), opt(r.src) === s.src); chk(opt(r.time, 'any'), opt(r.time) === dp); chk(opt(r.device, 'any'), opt(r.device) === dev); chk(opt(r.visitor, 'any'), opt(r.visitor) === vis);
      if (ok && ids(r.products).length && sc > score) { score = sc; rule = r; }
    }
    let l: Prod[]; let auto = false;
    if (rule) { l = await byIds(ids(rule.products)); this.why = L(rule.label); }
    else { const r = await smart(c.products, opt(c.auto_source, 'best_selling'), Math.max(num(c.limit, 8) * 2, 12)); l = r.items; auto = r.auto; this.why = ''; }
    if (bool(c.hide_oos, true)) l = l.filter((p) => p.available);
    const personal = bool(c.personalize, true) && Object.keys(mem().seen).length > 0;
    l = rank(l, bool(c.personalize, true)).slice(0, num(c.limit, 8));
    if (!this.why && personal) this.why = t('مرتبة حسب اهتمامك', 'Ordered by your interests');
    if (n === this.seq) { this.items = l; this.auto = auto; }
  }
  private badges(p: Prod) {
    const c = this.c; const b = [];
    if (bool(c.badge_discount, true) && p.discount >= 5) b.push(html`<span class="bdg">-${p.discount}%</span>`);
    if (bool(c.badge_stock, true) && p.qty != null && p.qty > 0 && p.qty <= num(c.low_stock, 5)) b.push(html`<span class="bdg warn">${t(`باقي ${p.qty}`, `${p.qty} left`)}</span>`);
    if (bool(c.badge_rating, true) && p.rating >= 4.8 && p.ratingCount >= 10) b.push(html`<span class="bdg alt">★ ${t('الأعلى تقييماً', 'Top rated')}</span>`);
    if (bool(c.badge_seen, true) && (mem().seen[p.id] || 0) > 0) b.push(html`<span class="bdg soft">👀 ${t('شاهدته', 'Viewed')}</span>`);
    return b;
  }
  render() {
    const c = this.c; const L_ = this.items; const lay = opt(c.layout, 'grid');
    const groups = bool(c.category_tabs, true) && L_ ? ['', ...new Set(L_.map((p) => p.category).filter(Boolean))].slice(0, 6) : [''];
    const shown = L_ ? L_.filter((p) => !groups[this.tab] || p.category === groups[this.tab]) : null;
    const m = mem();
    return this.shell(html`
      ${this.hints([this.auto && t('لم تختر منتجات؛ العنصر يعرض الآن من «' + opt(c.auto_source, 'best_selling') + '» في متجرك تلقائياً.', 'No products picked: showing your store source automatically.'),
        !list(c.rules).length && t('أضف «قاعدة» لتعرض منتجات مختلفة لزوار سناب أو في المساء مثلاً.', 'Add a rule to show different products per source or time.')])}
      ${this.why && bool(c.show_why, true) ? html`<div class="why">🧠 ${this.why}</div>` : ''}
      ${groups.length > 2 ? html`<div class="tabs">${groups.map((g, i) => html`<button class="chip ${i === this.tab ? 'on' : ''}" @click=${() => (this.tab = i)}>${g || t('الكل', 'All')}</button>`)}</div>` : ''}
      ${shown == null ? html`<div class="skel"></div>` : html`<div class=${lay === 'rail' ? 'rail' : 'grid'} style=${`--cols:${num(c.cols, 4)};--mcols:${num(c.mcols, 2)};--ratio:${opt(c.ratio, '1')}`}>
        ${shown.map((p) => this.card(p, { badges: this.badges(p), quick: bool(c.quick_add, true), rating: bool(c.show_rating, true),
          extra: bool(c.show_reason, true) && ((m.seen[p.id] || 0) > 0 || (p.category && (m.tags[p.category] || 0) > 1)) && affinity(p, m) > 1 ? html`<span class="reason">${t('لأنه يشبه اللي تصفحته', 'Similar to what you browsed')}</span>` : '' }))}</div>`}`,
      { eyebrow: t('مختار لك', 'For you'), title: t('اختيارات تتغيّر معك', 'Picks that adapt to you') });
  }
}
