from fields import *
VAR = [T("label", "اسم داخلي للنسخة", "", ml=False, mx=40),
       RADIO("src", "🎯 تظهر لزوار", SRCS), T("src_custom", "🎯 أو مصدر/حملة مخصصة (utm_source أو utm_campaign)", "", ml=False, mx=40),
       RADIO("device", "🎯 الجهاز", DEVICES), RADIO("time", "🎯 وقت اليوم", DAYPARTS),
       RADIO("season", "🎯 الموسم (يُكتشف تلقائياً)", [("any", "أي موسم")] + OCCS), RADIO("visitor", "🎯 نوع الزائر", VISITORS),
       T("eyebrow", "السطر العلوي", mx=50), T("title", "العنوان الرئيسي", mx=90), TA("subtitle", "الوصف", mx=220),
       IMG("image", "الصورة (1920×1080)"), IMG("image_m", "صورة الجوال (1080×1350)"), T("button", "نص الزر", mx=30), URL("link", "رابط الزر"),
       T("button2", "زر ثانٍ (اختياري)", mx=30), URL("link2", "رابط الزر الثاني"), T("coupon", "كود خصم لهذه النسخة", ml=False, mx=30),
       COLOR("accent", "لون خاص لهذه النسخة"), NUM("priority", "الأولوية عند التعارض", 0, 0, 10)]
hero = dict(title="بصيرة · الواجهة التي تعرف زائرها", icon="sicon-magic-wand", name="baseera-hero", fields=[
    COLL("variants", "نسخ الواجهة حسب الزائر", VAR, [
        {"label": "زوار سناب", "src": [{"label": "سناب شات", "value": "snapchat", "key": "snapchat"}], "eyebrow": "👻 خاص لمتابعي سناب", "title": "اللي شفته في سناب… صار بين يديك", "subtitle": "اطلب الحين واستخدم كود متابعينا", "coupon": "SNAP10", "button": "تسوّق اختيارات سناب", "link": "/"},
        {"label": "زوار تيك توك", "src": [{"label": "تيك توك", "value": "tiktok", "key": "tiktok"}], "eyebrow": "🎵 من تيك توك", "title": "الترند اللي شفته موجود هنا", "button": "شوف الترند", "link": "/"}], mx=24, item="نسخة"),
    T("eyebrow", "السطر العلوي الافتراضي", mx=50), T("title", "العنوان الافتراضي", "", mx=90), TA("subtitle", "الوصف الافتراضي", "", mx=220),
    IMG("image", "الصورة الافتراضية (فارغة = صورة أول منتج تلقائياً)"), IMG("image_m", "صورة الجوال الافتراضية"),
    T("button", "نص الزر", "تسوّق الآن", mx=30), URL("link", "رابط الزر"), T("button2", "زر ثانٍ", "", mx=30), URL("link2", "رابط الزر الثاني"), T("coupon", "كود خصم عام", ml=False, mx=30),
    RADIO("smart_mode", "🧠 الذكاء التلقائي عند عدم تطابق نسخة", [("full", "كامل: نص ذكي لكل مصدر وموسم"), ("greeting", "تحية ذكية فقط"), ("off", "إيقاف")]),
    SW("auto_season", "🧠 بدّل النص تلقائياً في المواسم (رمضان، العيد، اليوم الوطني...)", True), SW("override_title", "🧠 النص الذكي يحل محل العنوان الافتراضي", True),
    NUM("sticky_days", "🧠 تذكّر مصدر الزائر (أيام)", 7, 0, 30),
    SW("show_reason", "إظهار «لماذا أرى هذا» (مصدر، موسم، جهاز)", False), SW("show_coupon", "إظهار الكود بزر نسخ", True),
    RADIO("layout", "التخطيط", [("overlay", "صورة كاملة ونص فوقها"), ("split", "نص وصورة جنباً إلى جنب"), ("center", "نص في المنتصف")]),
    NUM("height", "الارتفاع (% من الشاشة)", 78, 40, 100), NUM("overlay", "تعتيم الصورة (%)", 50, 0, 90), NUM("headline_size", "حجم العنوان الرئيسي (px)", 60, 28, 96),
    SW("typewriter", "✨ كتابة العنوان حرفاً حرفاً", True), SW("kenburns", "✨ حركة تقريب سينمائية للصورة", True),
    SW("show_products", "إظهار بطاقات منتجات صغيرة داخل الواجهة", True)] + SRC("best_selling", 3, 6) + DESIGN(anim="fade"))
bar = dict(title="بصيرة · شريط ترحيب ذكي", icon="sicon-bell", name="baseera-welcome-bar", fields=[
    COLL("rules", "رسائل حسب الزائر", [RADIO("src", "🎯 المصدر", SRCS), RADIO("device", "🎯 الجهاز", DEVICES), RADIO("time", "🎯 الوقت", DAYPARTS), RADIO("visitor", "🎯 الزائر", VISITORS),
        T("emoji", "رمز", "✨", ml=False, mx=4), T("message", "الرسالة", mx=140), T("coupon", "كود", ml=False, mx=30), URL("link", "رابط"), T("link_text", "نص الرابط", mx=30), COLOR("bg", "لون الشريط")],
        [{"src": [{"label": "سناب شات", "value": "snapchat", "key": "snapchat"}], "emoji": "👻", "message": "متابعين سناب لهم خصم خاص", "coupon": "SNAP10"}], mx=20, item="رسالة"),
    SW("auto_messages", "🧠 رسائل ذكية تلقائية (مصدر، زيارة، سلة)", True), SW("cart_reminder", "🧠 ذكّر من عنده سلة محفوظة", True),
    T("fallback", "رسالة احتياطية لكل الزوار", "", mx=140), T("coupon", "كود عام", ml=False, mx=30), URL("link", "رابط عام"), T("link_text", "نص الرابط", "تسوّق الآن", mx=30),
    RADIO("position", "مكان الشريط", [("static", "أعلى القسم"), ("sticky", "ثابت أعلى الشاشة"), ("float", "عائم أسفل الشاشة")]),
    SW("dismissible", "زر إغلاق", True), NUM("remember_days", "لا يظهر بعد الإغلاق لمدة (أيام)", 3, 0, 60), SW("marquee", "نص متحرك"), NUM("speed", "سرعة الحركة (ثانية)", 18, 6, 60),
    COLOR("bar_bg", "لون الشريط"), COLOR("bar_text", "لون النص"), NUM("sticky_days", "تذكّر مصدر الزائر (أيام)", 7, 0, 30)] + DESIGN())
foryou = dict(title="بصيرة · اختيارات تتغيّر معك", icon="sicon-star", name="baseera-for-you", fields=HEAD("مختار لك", "اختيارات تتغيّر معك", "ترتيب المنتجات يتعلّم من تصفّح كل زائر على جهازه") + [
    COLL("rules", "منتجات حسب الزائر", [T("label", "عبارة تظهر للزائر", "مختار لزوار سناب", mx=60), RADIO("src", "🎯 المصدر", SRCS), RADIO("time", "🎯 الوقت", DAYPARTS), RADIO("device", "🎯 الجهاز", DEVICES), RADIO("visitor", "🎯 الزائر", VISITORS), PROD(label="المنتجات لهذه الحالة", mn=1)], [], mx=16, item="قاعدة"),
    ] + SRC("best_selling", 8, 24) + [
    SW("show_why", "إظهار سبب الترتيب «مرتبة حسب اهتمامك»", True), SW("show_reason", "إظهار «يشبه اللي تصفحته» على البطاقة", True), SW("category_tabs", "تبويبات تلقائية حسب أقسام المنتجات", True),
    RADIO("layout", "العرض", [("grid", "شبكة"), ("rail", "شريط أفقي بالسحب")]), NUM("cols", "أعمدة الكمبيوتر", 4, 2, 6), NUM("mcols", "أعمدة الجوال", 2, 1, 3),
    RADIO("ratio", "شكل الصورة", [("1", "مربع"), ("3/4", "طولي"), ("4/3", "عرضي")]),
    SW("badge_discount", "شارة الخصم الحقيقي", True), SW("badge_stock", "شارة الكمية المحدودة (من المخزون الفعلي)", True), NUM("low_stock", "حد الكمية المحدودة", 5, 1, 20),
    SW("badge_rating", "شارة الأعلى تقييماً", True), SW("badge_seen", "شارة «شاهدته» للزائر", True), SW("show_rating", "إظهار التقييم", True), SW("quick_add", "زر إضافة سريعة", True)] + DESIGN())
sky = dict(title="بصيرة · سماء المتجر الحيّة", icon="sicon-sun", name="baseera-sky", fields=HEAD("", "", "") + [
    COLL("moments", "رسائل حسب الوقت", [RADIO("time", "الوقت", DAYPARTS), RADIO("day", "اليوم", [("any", "كل الأيام"), ("weekday", "أيام العمل"), ("weekend", "الويكند (الجمعة والسبت)")]),
        T("title", "العنوان", mx=80), TA("text", "النص", mx=200), IMG("image", "صورة شفافة فوق السماء"), T("button", "نص الزر", mx=30), URL("link", "الرابط")], [], mx=15, item="لحظة"),
    T("button", "نص الزر الافتراضي", "تسوّق الآن", mx=30), URL("link", "الرابط الافتراضي"), SW("weekend_line", "🧠 جملة خاصة بالويكند", True),
    SW("show_hours", "🧠 حالة خدمة العملاء الآن (من ساعات العمل)", True), NUM("open_from", "تبدأ الخدمة (ساعة 0-23)", 9, 0, 23), NUM("open_to", "تنتهي الخدمة (ساعة 0-23)", 23, 0, 23), SW("closed_friday", "مغلق يوم الجمعة"),
    SW("show_clock", "إظهار الساعة واليوم", True), SW("show_orb", "شمس وقمر يتحركان مع الوقت", True), SW("show_dunes", "كثبان رملية", True), NUM("height", "الارتفاع (px)", 340, 200, 700), COLOR("sky_text", "لون النص"),
    ] + [COLOR(f"{d}_{p}", f"سماء {n} — {'أعلى' if p == 'top' else 'أسفل'}") for d, n in [("morning", "الصباح"), ("noon", "الظهر"), ("evening", "العصر"), ("night", "الليل"), ("late", "آخر الليل")] for p in ("top", "bottom")] + DESIGN(anim="fade"))
STG = [("new", "زائر جديد"), ("returning", "زائر عائد"), ("cart", "عنده سلة"), ("loyal", "زائر دائم")]
life = dict(title="بصيرة · رحلة الزائر", icon="sicon-user-circle", name="baseera-lifecycle", fields=HEAD("", "", "") + sum([[
    T(f"{k}_eyebrow", f"{n} · السطر العلوي", mx=40), T(f"{k}_title", f"{n} · العنوان (يدعم {{name}} {{store}} {{visits}})", mx=90), TA(f"{k}_text", f"{n} · النص", mx=220),
    T(f"{k}_coupon", f"{n} · كود خصم", ml=False, mx=30), T(f"{k}_button", f"{n} · نص الزر", mx=30), URL(f"{k}_link", f"{n} · الرابط")] for k, n in STG], []) + [
    NUM("loyal_after", "🧠 يصبح «زائراً دائماً» بعد (زيارات)", 4, 2, 20), SW("cart_stage", "🧠 قدّم رسالة السلة إذا فيها منتجات", True),
    RADIO("preview_stage", "معاينة مرحلة داخل المحرر فقط", [("auto", "تلقائي")] + STG), SW("show_products", "إظهار صور المنتجات (السلة/ما شاهده/الأكثر مبيعاً)", True)] + SRC("best_selling", 5, 8)[:2] + DESIGN(theme="ivory"))
dev = dict(title="بصيرة · دعوة حسب الجهاز", icon="sicon-mobile", name="baseera-device", fields=HEAD("", "", "") + [
    URL("ios_url", "رابط تطبيق App Store"), T("ios_title", "عنوان الآيفون", mx=60), TA("ios_text", "نص الآيفون", mx=160),
    URL("android_url", "رابط تطبيق Google Play"), T("android_title", "عنوان أندرويد", mx=60), TA("android_text", "نص أندرويد", mx=160),
    T("whatsapp", "رقم واتساب (مثال 9665xxxxxxxx)", ml=False, mx=20), T("wa_message", "رسالة واتساب الجاهزة", "السلام عليكم، عندي استفسار", mx=120), T("phone", "رقم الاتصال", ml=False, mx=20),
    T("mobile_title", "عنوان الجوال", mx=60), TA("mobile_text", "نص الجوال", mx=160), T("desktop_title", "عنوان الكمبيوتر", mx=60), TA("desktop_text", "نص الكمبيوتر", mx=160),
    SW("inapp_tip", "🧠 نصيحة الخروج من متصفح سناب/تيك توك/إنستقرام للدفع الأسرع", True), TA("inapp_text", "نص النصيحة", mx=200)] + DESIGN())
build("tw-baseera", repo="tw-baseera-the-page-that-knows-its-visitor", {"ar": "بَصيرة — الصفحة التي تعرف زائرها", "en": "Baseera — The Page That Knows Its Visitor"},
      {"ar": "6 عناصر ذكية تتكيّف مع كل زائر: واجهة تتبدل حسب مصدر الزيارة (سناب، تيك توك، قوقل...) والجهاز والوقت والموسم، شريط ترحيب ذكي، منتجات تترتب حسب سلوك الزائر، سماء حيّة تتبع الوقت وساعات العمل، رحلة الزائر (جديد/عائد/سلة/دائم)، ودعوة حسب الجهاز. تعمل فوراً بإعداد تلقائي من بيانات متجرك، بدون أي أرقام وهمية.",
       "en": "6 adaptive components: a hero that changes by traffic source, device, time and Saudi season, a smart welcome bar, a shelf ranked by each shopper's behaviour, a living sky that follows the clock and your support hours, a visitor-journey block (new/returning/cart/loyal) and a device-aware CTA. Auto-configured from your store data, never fake numbers."},
      [hero, bar, foryou, sky, life, dev])
