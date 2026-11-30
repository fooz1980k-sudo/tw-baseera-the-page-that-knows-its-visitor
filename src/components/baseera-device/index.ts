import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, bool, t } from '../../shared/salla';
import { device, os, inApp } from '../../shared/context';

/** Device-aware call to action: app links for iPhone or Android, WhatsApp on phones, «send to my phone» on desktop, and a gentle tip to leave Snapchat/TikTok/Instagram's in-app browser. */
export default class BaseeraDevice extends Smart {
  @state() private copied = false;
  static styles = [Smart.base, css`
    .row { display: grid; grid-template-columns: auto 1fr auto; gap: 18px; align-items: center; }
    @media (max-width: 760px) { .row { grid-template-columns: 1fr; text-align: center; justify-items: center; } }
    .ic { width: 64px; height: 64px; border-radius: 20px; display: grid; place-items: center; font-size: 30px; background: color-mix(in srgb, var(--A) 15%, transparent); }
    h3 { margin: 0 0 4px; font-size: clamp(20px, 2.4vw, 28px); } p { margin: 0; opacity: .75; line-height: 1.7; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
    .inapp { margin-top: 14px; padding: 12px 16px; border-radius: 14px; background: #fff7e6; color: #6b4a00; font-size: 14px; display: flex; gap: 10px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
  `];
  render() {
    const c = this.c; const dev = device(); const o = os(); const app = inApp(); const url = location.href.split('#')[0];
    const ios = String(c.ios_url || ''); const and = String(c.android_url || ''); const wa = String(c.whatsapp || '').replace(/\D/g, '');
    let icon = '💬'; let title = ''; let text = ''; const acts = [];
    if (dev !== 'desktop' && o === 'ios' && ios) { icon = ''; title = L(c.ios_title, t('تطبيقنا على الآيفون', 'Our iPhone app')); text = L(c.ios_text, t('تجربة أسرع وتنبيهات بالعروض', 'Faster, with offer alerts')); acts.push(html`<a class="btn" href=${ios}>${t('حمّل من App Store', 'Get it on the App Store')}</a>`); }
    else if (dev !== 'desktop' && o === 'android' && and) { icon = '🤖'; title = L(c.android_title, t('تطبيقنا على أندرويد', 'Our Android app')); text = L(c.android_text, t('تجربة أسرع وتنبيهات بالعروض', 'Faster, with offer alerts')); acts.push(html`<a class="btn" href=${and}>${t('حمّل من Google Play', 'Get it on Google Play')}</a>`); }
    else if (dev !== 'desktop') { icon = '💬'; title = L(c.mobile_title, t('محتار؟ كلّمنا بضغطة', 'Need help? One tap away')); text = L(c.mobile_text, t('نرد عليك واتساب ونساعدك تختار', 'We reply on WhatsApp and help you choose'));
      if (wa) acts.push(html`<a class="btn" href=${`https://wa.me/${wa}?text=${encodeURIComponent(L(c.wa_message, t('السلام عليكم، عندي استفسار', 'Hello, I have a question')))}`}>${t('واتساب', 'WhatsApp')}</a>`);
      if (c.phone) acts.push(html`<a class="btn ghost" href=${`tel:${c.phone}`}>${t('اتصال', 'Call')}</a>`);
      if (!acts.length) { title = t('شارك المتجر مع أحبابك', 'Share the store with friends'); text = t('أرسل الرابط بضغطة واحدة', 'Send the link in one tap'); icon = '📤';
        acts.push(html`<a class="btn" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(url)}`}>${t('شاركه واتساب', 'Share on WhatsApp')}</a>`); } }
    else { icon = '📲'; title = L(c.desktop_title, t('كمّل التسوق من جوالك', 'Continue on your phone')); text = L(c.desktop_text, t('أرسل رابط الصفحة لجوالك وكمّل من وين ما كنت', 'Send this page to your phone and continue anywhere'));
      acts.push(html`<a class="btn" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(url)}`}>${t('أرسله لي واتساب', 'Send via WhatsApp')}</a>`);
      acts.push(html`<button class="btn ghost" @click=${() => { navigator.clipboard?.writeText(url); this.copied = true; }}>${this.copied ? t('تم النسخ ✓', 'Copied ✓') : t('انسخ الرابط', 'Copy link')}</button>`); }
    if (!acts.length && !(app && bool(c.inapp_tip, true))) return nothing;
    return this.shell(html`<div class="panel">
      ${acts.length ? html`<div class="row"><div class="ic">${icon}</div><div><h3>${title}</h3><p>${text}</p></div><div class="acts">${acts}</div></div>` : ''}
      ${app && bool(c.inapp_tip, true) ? html`<div class="inapp"><span>⚡ ${L(c.inapp_text, t(`تتصفح من داخل ${app}؟ افتح الصفحة في المتصفح لدفع أسرع بـ Apple Pay ومدى`, `Browsing inside ${app}? Open in your browser for faster Apple Pay checkout`))}</span>
        <button class="btn sm" @click=${() => { navigator.clipboard?.writeText(url); this.copied = true; }}>${this.copied ? t('تم ✓', 'Done ✓') : t('انسخ الرابط', 'Copy link')}</button></div>` : ''}
    </div>`, { title: '' });
  }
}
