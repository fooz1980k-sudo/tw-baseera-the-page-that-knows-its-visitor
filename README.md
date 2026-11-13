# بَصيرة — الصفحة التي تعرف زائرها
**Baseera — The Page That Knows Its Visitor** — Twilight Component Bundle لمتاجر سلة (ثيم رائد وأي ثيم يدعم Twilight).

6 عناصر ذكية تتكيّف مع كل زائر: واجهة تتبدل حسب مصدر الزيارة (سناب، تيك توك، قوقل...) والجهاز والوقت والموسم، شريط ترحيب ذكي، منتجات تترتب حسب سلوك الزائر، سماء حيّة تتبع الوقت وساعات العمل، رحلة الزائر (جديد/عائد/سلة/دائم)، ودعوة حسب الجهاز. تعمل فوراً بإعداد تلقائي من بيانات متجرك، بدون أي أرقام وهمية.

6 adaptive components: a hero that changes by traffic source, device, time and Saudi season, a smart welcome bar, a shelf ranked by each shopper's behaviour, a living sky that follows the clock and your support hours, a visitor-journey block (new/returning/cart/loyal) and a device-aware CTA. Auto-configured from your store data, never fake numbers.

| العنصر | الوظيفة | عدد الإعدادات |
|---|---|---|
| `salla-baseera-hero` | الواجهة التي تعرف زائرها | 78 |
| `salla-baseera-welcome-bar` | شريط ترحيب ذكي | 55 |
| `salla-baseera-for-you` | اختيارات تتغيّر معك | 60 |
| `salla-baseera-sky` | سماء المتجر الحيّة | 64 |
| `salla-baseera-lifecycle` | رحلة الزائر | 64 |
| `salla-baseera-device` | دعوة حسب الجهاز | 49 |

**مجموع الإعدادات: 370** — تشمل لكل عنصر 30 إعداد تصميم موحد (السمة، الألوان، الخط، المسافات، الحركة، الجدولة، الإخفاء حسب الجهاز، مساعد الإعداد داخل المحرر).

## ذكاء العناصر
- **للتاجر:** إذا تُركت المنتجات فارغة يختار العنصر تلقائياً من بيانات متجرك (الأكثر مبيعاً، الأحدث، العروض…) ويكتب نصوصاً جاهزة بالعربية والإنجليزية، مع مساعد إعداد يظهر داخل المحرر فقط.
- **للعميل:** ذاكرة على جهاز العميل فقط (localStorage) لما شاهده وأضافه، لترتيب الاقتراحات — بدون أي بيانات شخصية تُرسل.
- **بدون أرقام مزيفة:** المخزون والمبيعات والتقييمات والخصومات وتواريخ انتهاء العروض تُقرأ من بيانات سلة الحقيقية فقط، وما لا يتوفر لا يُعرض.

## التطوير
```bash
pnpm install
pnpm run build        # vite build — dist/<component>.js
pnpm run build:split  # كل عنصر في ملف مستقل
```
المعاينة المحلية بالبيانات التجريبية: `demo/index.html` (بيانات عينة فقط).

## صور
![00-cover-1600x1200.jpg](listing/00-cover-1600x1200.jpg)
![01-baseera-hero-1600x1200.jpg](listing/01-baseera-hero-1600x1200.jpg)
![02-baseera-welcome-bar-1600x1200.jpg](listing/02-baseera-welcome-bar-1600x1200.jpg)
![03-baseera-for-you-1600x1200.jpg](listing/03-baseera-for-you-1600x1200.jpg)
![04-baseera-sky-1600x1200.jpg](listing/04-baseera-sky-1600x1200.jpg)
![05-baseera-lifecycle-1600x1200.jpg](listing/05-baseera-lifecycle-1600x1200.jpg)
![06-baseera-device-1600x1200.jpg](listing/06-baseera-device-1600x1200.jpg)
