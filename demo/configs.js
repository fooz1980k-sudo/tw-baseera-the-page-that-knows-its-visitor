// Demo visitor: came from Snapchat (utm_source in the URL), 3rd visit, opened two products before. Sample data only.
localStorage.setItem('tw_smart_mem_v1', JSON.stringify({ first: Date.now() - 9 * 864e5, last: Date.now() - 864e5, visits: 2, srcFirst: 'snapchat', srcLast: 'snapchat', seen: { 110: 3, 107: 2, 101: 1 }, carted: [], prices: [289, 175, 380], tags: { 'هدايا': 3, 'عناية': 2 }, answers: {}, avail: {}, dismissed: {} }));
sessionStorage.clear(); window.__user = 'نورة';
const sel = (v, l) => [{ value: v, label: l, key: v }];
window.__cfg = {
  'baseera-hero': { config: { variants: [{ label: 'سناب', src: sel('snapchat', 'سناب'), eyebrow: '👻 خاص لمتابعي سناب', title: 'اللي شفته في سناب… صار بين يديك', subtitle: 'عطور وهدايا مختارة لمتابعينا، والتوصيل خلال 48 ساعة', coupon: 'SNAP10', button: 'تسوّق اختيارات سناب', link: '#', button2: 'كل العروض', link2: '#' }],
    image: 'img/hero1.jpg', layout: sel('overlay'), height: 80, overlay: 55, show_reason: true, typewriter: false, show_products: true, limit: 3 } },
  'baseera-welcome-bar': { config: { auto_messages: true, coupon: 'SNAP10', link: '#', position: sel('static') } },
  'baseera-for-you': { config: { limit: 8, cols: 4, personalize: true, s_theme: sel('ivory') } },
  'baseera-sky': { config: { show_hours: true, open_from: 9, open_to: 23, button: 'اكتشف اختيارات اليوم' } },
  'baseera-lifecycle': { config: { s_theme: sel('ivory'), returning_coupon: 'BACK15' } },
  'baseera-device': { config: { whatsapp: '966500000000', ios_url: '', s_theme: sel('light') } },
};
