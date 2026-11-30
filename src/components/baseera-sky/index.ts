import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, isEn, customerName } from '../../shared/salla';
import { daypart, weekend, type Daypart } from '../../shared/context';

type R = Record<string, unknown>;
const SKY: Record<Daypart, [string, string]> = { morning: ['#ffd9a8', '#8ec5ff'], noon: ['#7cc4ff', '#cfeaff'], evening: ['#ff9a62', '#7b4fa1'], night: ['#1b2a5a', '#0b1026'], late: ['#0b1026', '#020308'] };
const DEF: Record<Daypart, [string, string, string, string]> = {
  morning: ['صباح الخير', 'ابدأ يومك بشيء يفرحك', 'Good morning', 'Start your day with something you love'],
  noon: ['يومك سعيد', 'استراحة قصيرة؟ تصفّح الجديد', 'Good afternoon', 'Short break? See what is new'],
  evening: ['مساء الخير', 'اختيارات المساء جاهزة', 'Good evening', 'Evening picks are ready'],
  night: ['مساء النور', 'وقت هادي للتسوق براحتك', 'Good evening', 'A calm time to shop'],
  late: ['سهرانين؟', 'المتجر صاحي معك', 'Up late?', 'The store is awake with you'],
};
const DAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
/** A living sky banner: real local time, sky colour and sun or moon position follow the clock; text, offer and support status change with the time of day and the store's real working hours. */
export default class BaseeraSky extends Smart {
  @state() private now = new Date();
  private tm = 0;
  static styles = [Smart.base, css`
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
  connectedCallback() { super.connectedCallback(); this.tm = window.setInterval(() => (this.now = new Date()), 30000); }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.tm); }
  /** Real support status from the merchant's hours (Saudi weekend aware). */
  private support(): { open: boolean; text: string } | null {
    const c = this.c; if (!bool(c.show_hours, true)) return null;
    const from = num(c.open_from, 9); const to = num(c.open_to, 23); const off = bool(c.closed_friday, false) && this.now.getDay() === 5;
    const h = this.now.getHours() + this.now.getMinutes() / 60; const open = !off && (from < to ? h >= from && h < to : h >= from || h < to);
    const fmt = (x: number) => `${((x + 11) % 12) + 1}${x < 12 ? t(' ص', ' am') : t(' م', ' pm')}`;
    return { open, text: open ? t(`خدمة العملاء متاحة الآن حتى ${fmt(to)}`, `Support is online until ${fmt(to)}`) : t(`نرد عليك من ${fmt(from)}${off ? ' يوم السبت' : ''}`, `We reply from ${fmt(from)}`) };
  }
  render() {
    const c = this.c; const en = isEn(); const dp = daypart(this.now); const wk = weekend(this.now);
    const rule = list<R>(c.moments).find((r) => (opt(r.time, 'any') === 'any' || opt(r.time) === dp) && (opt(r.day, 'any') === 'any' || (opt(r.day) === 'weekend') === wk));
    const d = DEF[dp]; const name = customerName();
    const title = (rule && L(rule.title)) || `${d[en ? 2 : 0]}${name ? (en ? `, ${name}` : ` يا ${name}`) : ''}`;
    const text = (rule && L(rule.text)) || (wk && bool(c.weekend_line, true) ? t('ويكند سعيد! خذ وقتك في التصفح', 'Happy weekend! Take your time') : d[en ? 3 : 1]);
    const btn = (rule && L(rule.button)) || L(c.button, t('تسوّق الآن', 'Shop now')); const link = String((rule && rule.link) || c.link || '/');
    const h = this.now.getHours() + this.now.getMinutes() / 60;
    const day = h >= 5.5 && h < 18.5; const prog = day ? (h - 5.5) / 13 : ((h < 5.5 ? h + 24 : h) - 18.5) / 11;
    const x = 8 + prog * 84; const y = 70 - Math.sin(prog * Math.PI) * 55;
    const own = bool(c.custom_sky, false); const [s1, s2] = own ? [String(c[`${dp}_top`] || SKY[dp][0]), String(c[`${dp}_bottom`] || SKY[dp][1])] : SKY[dp];
    const sup = this.support(); const img = String((rule && rule.image) || '');
    const time = new Intl.DateTimeFormat(en ? 'en-GB' : 'ar-SA-u-nu-latn', { hour: 'numeric', minute: '2-digit' }).format(this.now);
    return this.shell(html`<div class="sky" style=${`--s1:${s1};--s2:${s2};--h:${num(c.height, 340)}px;--st:${day ? 0 : 1};${own && c.sky_text ? `--skyfg:${c.sky_text}` : ''}`}>
        <div class="stars"></div>${bool(c.show_orb, true) ? html`<div class="orb ${day ? 'sun' : 'moon'}" style=${`--x:${document.documentElement.dir === 'rtl' ? 100 - x : x}%;--y:${y}%`}></div>` : ''}
        ${img ? html`<img src=${img} alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;mix-blend-mode:luminosity" />` : ''}
        ${bool(c.show_dunes, true) ? html`<div class="dunes"></div>` : ''}
        <div class="c">
          ${bool(c.show_clock, true) ? html`<div class="clock"><span>🕰️ ${time}</span><span>${en ? this.now.toLocaleDateString('en-GB', { weekday: 'long' }) : DAYS_AR[this.now.getDay()]}</span>${sup ? html`<span class="open"><i class="dot ${sup.open ? '' : 'off'}"></i>${sup.text}</span>` : ''}</div>` : ''}
          <h3>${title}</h3><p>${text}</p>
          ${btn ? html`<div><a class="btn" href=${link}>${btn}</a></div>` : ''}
        </div></div>`, { title: '' });
  }
}
