// Internal linking map: single source for INTERNAL_LINKING_MAP.md and (later) build-time checks.
// status: L = launch, C = conditional (Q-dependency), N = candidate neighborhood (Q8)
const pages = {
  home: { url: "/", name: "الرئيسية", status: "L" },
  about: { url: "/about/", name: "من نحن", status: "L" },
  contact: { url: "/contact/", name: "اتصل بنا", status: "L" },
  faq: { url: "/faq/", name: "الأسئلة الشائعة", status: "L" },
  privacy: { url: "/privacy-policy/", name: "سياسة الخصوصية", status: "L" },
  services: { url: "/services/", name: "الخدمات (محور)", status: "L" },
  da: { url: "/services/disassembly-assembly/", name: "فك وتركيب الأثاث", status: "L" },
  pk: { url: "/services/furniture-packing/", name: "تغليف العفش", status: "L" },
  st: { url: "/services/furniture-storage/", name: "تخزين العفش", status: "C", dep: "Q6" },
  dy: { url: "/services/dyna-moving-truck/", name: "الدينا وسيارات النقل", status: "L" },
  va: { url: "/services/villa-apartment-moving/", name: "نقل الشقق والفلل", status: "L" },
  of: { url: "/services/office-moving/", name: "نقل المكاتب", status: "L" },
  within: { url: "/services/moving-within-riyadh/", name: "نقل عفش داخل الرياض (خدمة)", status: "L" },
  north: { dropped: "D68", url: "/moving-within-riyadh/north-riyadh/", name: "شمال الرياض", status: "L" },
  east: { dropped: "D68", url: "/moving-within-riyadh/east-riyadh/", name: "شرق الرياض", status: "L" },
  west: { dropped: "D68", url: "/moving-within-riyadh/west-riyadh/", name: "غرب الرياض", status: "L" },
  south: { dropped: "D68", url: "/moving-within-riyadh/south-riyadh/", name: "جنوب الرياض", status: "L" },
  yasmin: { url: "/moving-within-riyadh/al-yasmin/", name: "حي الياسمين", status: "X", dropped: "D68", dep: "Q8", region: "north" },
  narjis: { url: "/moving-within-riyadh/al-narjis/", name: "حي النرجس", status: "X", dropped: "D68", dep: "Q8", region: "north" },
  rimal: { url: "/moving-within-riyadh/al-rimal/", name: "حي الرمال", status: "X", dropped: "D68", dep: "Q8", region: "east" },
  laban: { url: "/moving-within-riyadh/dhahrat-laban/", name: "حي ظهرة لبن", status: "X", dropped: "D68", dep: "Q8", region: "west" },
  suwaidi: { url: "/moving-within-riyadh/al-suwaidi/", name: "حي السويدي", status: "X", dropped: "D68", dep: "Q8", region: "west" },
  shifa: { url: "/moving-within-riyadh/al-shifa/", name: "حي الشفاء", status: "X", dropped: "D68", dep: "Q8", region: "south" },
  cities: { url: "/moving-from-riyadh/", name: "النقل بين المدن (محور)", status: "C", dep: "Q7" },
  jeddah: { url: "/moving-from-riyadh/jeddah/", name: "الرياض ↔ جدة", status: "C", dep: "Q7" },
  dammam: { url: "/moving-from-riyadh/dammam/", name: "الرياض ↔ الدمام", status: "C", dep: "Q7" },
  makkah: { url: "/moving-from-riyadh/makkah/", name: "الرياض ↔ مكة", status: "C", dep: "Q7" },
  madinah: { url: "/moving-from-riyadh/madinah/", name: "الرياض ↔ المدينة", status: "C", dep: "Q7" },
  qassim: { url: "/moving-from-riyadh/qassim/", name: "الرياض ↔ القصيم", status: "C", dep: "Q7" },
  prices: { url: "/prices/", name: "الأسعار", status: "L" },
  best: { url: "/best-moving-company-riyadh/", name: "كيف تختار أفضل شركة", status: "L" },
  blog: { url: "/blog/", name: "المدونة (محور)", status: "L" },
  a_guide: { url: "/blog/moving-guide-riyadh/", name: "مقال: دليل نقل العفش (محوري)", status: "L" },
  a_pack: { url: "/blog/how-to-pack-furniture/", name: "مقال: طريقة تغليف الأثاث", status: "L" },
  a_fridge: { url: "/blog/how-to-move-a-fridge/", name: "مقال: نقل الثلاجة", status: "L" },
  a_dyna: { url: "/blog/dyna-vs-pickup-vs-lorry/", name: "مقال: دينا أم ونيت أم لوري", status: "L" },
  a_choose: { url: "/blog/how-to-choose-moving-company/", name: "مقال: كيف تختار شركة موثوقة", status: "L" },
  a_kitchen: { url: "/blog/moving-kitchen-without-damage/", name: "مقال: نقل المطبخ", status: "L" },
  a_boxes: { url: "/blog/how-many-boxes-do-i-need/", name: "مقال: كم كرتون تحتاج", status: "L" },
  a_quotes: { url: "/blog/compare-moving-quotes/", name: "مقال: مقارنة عروض الأسعار", status: "L" },
};

// Global links (every page): header, footer, mobile bar. Breadcrumb links are added per type.
const header = ["home", "services", "da", "pk", "st", "dy", "va", "of", "within", "cities", "prices", "blog", "about", "contact"];
const footer = ["services", "da", "pk", "st", "dy", "va", "of", "within", "cities", "prices", "best", "blog", "faq", "about", "contact", "privacy"];

// Contextual links: [source, target, anchors (variants), placement, reason]
const L = [];
const add = (s, t, a, p, r) => L.push({ s, t, a, p, r });

// ----- Home
add("home", "within", ["تفاصيل خدمة النقل داخل الرياض", "كيف ننقل عفشك من حي لآخر"], "قسم النقل داخل الرياض", "ابن مباشر + فصل نية D20");
for (const k of ["da", "pk", "st", "dy", "va", "of"]) add("home", k, ["(عنوان البطاقة = اسم الخدمة)"], "بطاقات الخدمات", "توزيع القوة للخدمات");
for (const k of ["north", "east", "west", "south"]) add("home", k, ["(اسم المنطقة)"], "قسم المناطق", "محاور المناطق على عمق 1");
add("home", "cities", ["النقل بين المدن"], "قسم المدن", "محور المدن");
add("home", "prices", ["اطلع على الأسعار والعوامل المؤثرة", "احسب التكلفة التقديرية"], "قسم الأسعار + Hero", "نية تجارية عالية");
add("home", "best", ["كيف تختار شركة نقل عفش"], "قسم لماذا الناقل", "صفحة قرار");
add("home", "about", ["تعرّف على فريق الناقل"], "شريط الثقة", "E-E-A-T");
add("home", "a_guide", ["(بطاقة مقال)"], "من المدونة", "أحدث/أهم المقالات");
add("home", "a_pack", ["(بطاقة مقال)"], "من المدونة", "");
add("home", "a_dyna", ["(بطاقة مقال)"], "من المدونة", "");

// ----- Services hub
for (const k of ["da", "pk", "st", "dy", "va", "of"]) add("services", k, ["(اسم الخدمة + وصف قصير)"], "قائمة الخدمات", "محور ← أبناء");
add("services", "within", ["النقل المتكامل داخل الرياض"], "مقدمة", "الخدمة الأم");
add("services", "prices", ["أسعار الخدمات"], "خاتمة", "");

// ----- Within Riyadh (hub)
for (const k of ["north", "east", "west", "south"]) add("within", k, ["نقل عفش " + pages[k].name], "قسم المناطق", "محور ← مناطق");
add("within", "da", ["فك غرف النوم والمطابخ وتركيبها", "الفك والتركيب"], "ماذا تشمل الخدمة", "مكوّن الباقة");
add("within", "pk", ["التغليف بمواد مناسبة لكل قطعة"], "ماذا تشمل الخدمة", "مكوّن الباقة");
add("within", "dy", ["اختيار حجم الدينا المناسب"], "ماذا تشمل الخدمة", "مكوّن الباقة");
add("within", "va", ["نقل الفلل والشقق"], "أنواع النقل", "");
add("within", "prices", ["كم تكلف الخدمة؟"], "قسم السعر", "");
add("within", "a_guide", ["دليل الاستعداد ليوم النقل"], "الاستعداد", "مقال داعم");
add("within", "a_fridge", ["طريقة تجهيز الثلاجة قبل النقل"], "الاستعداد", "مقال داعم");
add("within", "cities", ["النقل خارج الرياض"], "خاتمة", "تمييز النطاق");
for (const n of ["yasmin", "narjis", "rimal", "laban", "suwaidi", "shifa"]) add("within", n, ["(بطاقة: " + pages[n].name + ")"], "أحياء بصفحات مفصلة (5–8 فقط)", "محور ← أحياء: يضمن رابطين على الأقل لكل حي");

// ----- Region hubs
const regionKids = { north: ["yasmin", "narjis"], east: ["rimal"], west: ["laban", "suwaidi"], south: ["shifa"] };
const regionSiblings = { north: ["east", "west"], east: ["north", "south"], west: ["north", "south"], south: ["east", "west"] };
for (const r of ["north", "east", "west", "south"]) {
  add(r, "within", ["خدمة النقل داخل الرياض"], "مقدمة", "ابن ← محور");
  for (const n of regionKids[r]) add(r, n, ["(بطاقة: " + pages[n].name + ")"], "أحياء نخدمها بصفحات مفصلة", "منطقة ← أحياء (الموجودة فقط)");
  add(r, "dy", ["الدينا المناسبة لبيوت " + pages[r].name], "الخدمات الأكثر طلبًا", "");
  add(r, "da", ["فك وتركيب"], "الخدمات الأكثر طلبًا", "");
  add(r, "va", [r === "north" ? "نقل الفلل" : "نقل الشقق والفلل"], "طبيعة السكن", "");
  for (const s of regionSiblings[r]) add(r, s, [pages[s].name], "خاتمة: مناطق أخرى", "جانبي جغرافي (منطقتان متجاورتان فقط)");
}

// ----- Neighborhoods (candidates)
const nbNeighbors = { yasmin: ["narjis"], narjis: ["yasmin"], rimal: [], laban: ["suwaidi"], suwaidi: ["laban"], shifa: [] };
for (const n of Object.keys(nbNeighbors)) {
  const reg = pages[n].region;
  add(n, reg, ["أحياء " + pages[reg].name, pages[reg].name], "مقدمة أو طبيعة الحي", "ابن ← أب");
  add(n, "dy", ["حجم الدينا المعتاد في الحي"], "خطة النقل المناسبة", "خدمة يحتاجها الزائر");
  add(n, "da", ["فك وتركيب"], "خطة النقل", "");
  add(n, "pk", ["التغليف"], "خطة النقل", "");
  add(n, "prices", ["تقدير التكلفة"], "CTA", "تحويل");
  for (const m of nbNeighbors[n]) add(n, m, [pages[m].name + " المجاور"], "أحياء مجاورة", "جانبي: مجاور فعليًا (يُتحقق من الخريطة)");
}

// ----- Services
add("da", "pk", ["نغلف القطع المفكوكة"], "كيف نحمي الأثاث", "خدمة مكملة");
add("da", "within", ["ضمن خدمة النقل داخل الرياض"], "مقدمة", "الخدمة الأم");
add("da", "prices", ["أسعار الفك والتركيب"], "السعر", "");
add("da", "a_kitchen", ["كيف ننقل المطبخ دون تلف"], "أنواع الأثاث: المطابخ", "مقال داعم");
add("da", "va", ["نقل الفلل والشقق"], "خاتمة", "");
add("pk", "da", ["الفك قبل التغليف"], "مراحل التنفيذ", "خدمة مكملة");
add("pk", "st", ["التغليف للتخزين الطويل"], "أنواع التغليف", "خدمة مكملة (إن وُجدت)");
add("pk", "a_pack", ["دليل تغليف الأثاث قطعة بقطعة"], "كيف نحمي الأثاث", "مقال داعم");
add("pk", "a_boxes", ["كم كرتون تحتاج"], "المواد", "مقال داعم");
add("pk", "within", ["خدمة النقل داخل الرياض"], "مقدمة", "");
add("pk", "prices", ["تكلفة التغليف"], "السعر", "");
add("st", "pk", ["التغليف المناسب للتخزين"], "كيف نحمي الأثاث", "");
add("st", "within", ["النقل من وإلى المستودع"], "مراحل التنفيذ", "");
add("st", "prices", ["أسعار النقل"], "السعر", "أسعار التخزين تبقى في الصفحة نفسها");
add("dy", "a_dyna", ["الفرق بين الدينا والونيت واللوري بالتفصيل"], "أنواع السيارات", "مقال داعم");
add("dy", "va", ["لنقل الفلل"], "جدول السيارة المناسبة", "");
add("dy", "within", ["النقل داخل الرياض"], "مقدمة", "");
add("dy", "cities", ["اللوري للنقل بين المدن"], "اللوري", "");
add("dy", "prices", ["سعر الدينا"], "السعر", "");
add("dy", "north", ["شمال الرياض"], "أين نعمل", "ربط بالمناطق");
add("dy", "south", ["جنوب الرياض"], "أين نعمل", "");
add("va", "dy", ["السيارة المناسبة لحجم البيت"], "الخطة", "");
add("va", "da", ["فك الدواليب والمطابخ"], "مراحل التنفيذ", "");
add("va", "pk", ["تغليف المجالس والثريات"], "كيف نحمي الأثاث", "");
add("va", "within", ["النقل داخل الرياض"], "مقدمة", "");
add("va", "prices", ["تكلفة نقل الشقة أو الفيلا"], "السعر", "");
add("va", "a_guide", ["خطة الاستعداد"], "خطوات الطلب", "مقال داعم");
add("of", "pk", ["تغليف الأجهزة والملفات"], "مراحل التنفيذ", "");
add("of", "da", ["فك المكاتب والطاولات"], "مراحل التنفيذ", "");
add("of", "dy", ["السيارات المناسبة"], "الخطة", "");
add("of", "contact", ["اطلب زيارة تخطيط"], "CTA", "B2B");

// ----- Cities
add("cities", "jeddah", ["الرياض ↔ جدة"], "المسارات", "محور ← أبناء");
add("cities", "dammam", ["الرياض ↔ الدمام والخبر"], "المسارات", "");
add("cities", "makkah", ["الرياض ↔ مكة"], "المسارات", "");
add("cities", "madinah", ["الرياض ↔ المدينة"], "المسارات", "");
add("cities", "qassim", ["الرياض ↔ القصيم"], "المسارات", "");
add("cities", "pk", ["التغليف للمسافات الطويلة"], "كيف ننفذ", "");
add("cities", "dy", ["الشاحنات المستخدمة"], "كيف ننفذ", "");
add("cities", "within", ["النقل داخل الرياض"], "خاتمة", "تمييز النطاق");
for (const c of ["jeddah", "dammam", "makkah", "madinah", "qassim"]) {
  add(c, "cities", ["كل مسارات النقل بين المدن"], "مقدمة", "ابن ← أب");
  add(c, "pk", ["تغليف للطرق الطويلة"], "كيف ننفذ", "");
  add(c, "dy", ["نوع الشاحنة"], "نوع الشاحنة", "");
  add(c, "prices", ["عوامل السعر"], "السعر", "");
}
add("jeddah", "makkah", ["مسار الرياض ↔ مكة"], "خاتمة", "مسارات غربية متقاربة");
add("makkah", "jeddah", ["مسار الرياض ↔ جدة"], "خاتمة", "");
add("makkah", "madinah", ["مسار الرياض ↔ المدينة"], "خاتمة", "");
add("madinah", "makkah", ["مسار الرياض ↔ مكة"], "خاتمة", "");

// ----- Decision pages
add("prices", "within", ["الخدمة المتكاملة داخل الرياض"], "ما يشمله السعر", "");
add("prices", "da", ["الفك والتركيب"], "البنود الإضافية", "");
add("prices", "pk", ["التغليف"], "البنود الإضافية", "");
add("prices", "st", ["أسعار التخزين الشهري"], "البنود الإضافية", "سعر التخزين في صفحته");
add("prices", "dy", ["أحجام السيارات"], "العوامل", "");
add("prices", "a_quotes", ["كيف تقارن عروض الأسعار"], "كيف تحصل على أفضل سعر", "مقال داعم");
add("prices", "cities", ["أسعار النقل بين المدن"], "خاتمة", "");
add("prices", "contact", ["اطلب عرض سعر مفصل"], "CTA", "تحويل");
add("best", "a_choose", ["أسئلة تطرحها قبل الحجز"], "المعايير", "مقال داعم");
add("best", "about", ["من نحن وكيف نعمل"], "كيف نطبق المعايير", "ثقة");
add("best", "prices", ["أسعار واضحة ومكتوبة"], "المعايير", "");
add("best", "contact", ["تواصل معنا"], "CTA", "");

// ----- Trust pages
add("about", "services", ["خدماتنا"], "ماذا نقدم", "");
add("about", "within", ["المناطق التي نخدمها"], "مناطق الخدمة", "");
add("about", "contact", ["تواصل معنا"], "CTA", "");
add("contact", "prices", ["الأسعار التقديرية"], "قبل النموذج", "");
add("contact", "faq", ["الأسئلة الشائعة"], "قبل النموذج", "");
add("faq", "prices", ["صفحة الأسعار"], "إجابات السعر", "كل إجابة تربط بصفحتها المختصة");
add("faq", "da", ["الفك والتركيب"], "إجابات", "");
add("faq", "pk", ["التغليف"], "إجابات", "");
add("faq", "st", ["التخزين"], "إجابات", "");
add("faq", "dy", ["الدينا"], "إجابات", "");
add("faq", "within", ["النقل داخل الرياض"], "إجابات", "");
add("faq", "cities", ["النقل بين المدن"], "إجابات", "");
add("faq", "best", ["كيف تختار شركة"], "إجابات", "");

// ----- Blog hub & articles
for (const a of ["a_guide", "a_pack", "a_fridge", "a_dyna", "a_choose", "a_kitchen", "a_boxes", "a_quotes"]) add("blog", a, ["(بطاقة مقال)"], "مجمعة حسب الخدمة", "محور ← مقالات");
add("a_guide", "within", ["خدمة النقل المتكامل داخل الرياض"], "قسم يوم النقل", "الصفحة المدعومة (رئيسي)");
add("a_guide", "a_pack", ["طريقة تغليف الأثاث"], "قبل أسبوع", "");
add("a_guide", "a_fridge", ["تجهيز الثلاجة"], "قبل يوم", "");
add("a_guide", "a_boxes", ["كم كرتون تحتاج"], "قبل أسبوعين", "");
add("a_guide", "best", ["معايير اختيار الشركة"], "قبل 3 أسابيع", "");
add("a_pack", "pk", ["خدمة تغليف العفش"], "متى تستعين بمختص", "الصفحة المدعومة (رئيسي)");
add("a_pack", "a_boxes", ["عدد الكراتين المناسب"], "المواد", "");
add("a_fridge", "within", ["ننقل الأجهزة الكبيرة ضمن خدمة النقل"], "متى تستعين بمختص", "الصفحة المدعومة (رئيسي)");
add("a_fridge", "a_guide", ["دليل نقل العفش الكامل"], "خلاصة", "");
add("a_dyna", "dy", ["سيارات النقل لدينا وأحجامها"], "الجدول", "الصفحة المدعومة (رئيسي)");
add("a_dyna", "va", ["نقل الفلل"], "اللوري", "");
add("a_choose", "best", ["كيف نطبق هذه المعايير في الناقل"], "خلاصة", "الصفحة المدعومة (رئيسي)");
add("a_choose", "a_quotes", ["مقارنة عروض الأسعار"], "اطلب عرضًا مكتوبًا", "");
add("a_kitchen", "da", ["خدمة فك وتركيب المطابخ"], "متى تستعين بمختص", "الصفحة المدعومة (رئيسي)");
add("a_kitchen", "a_pack", ["تغليف الأبواب والأسطح"], "التغليف", "");
add("a_boxes", "pk", ["نوفر مواد التغليف مع الخدمة"], "خلاصة", "الصفحة المدعومة (رئيسي)");
add("a_boxes", "a_pack", ["طريقة التغليف"], "التعبئة", "");
add("a_quotes", "prices", ["أسعار الناقل وما تشمله"], "بنود يجب أن تظهر", "الصفحة المدعومة (رئيسي)");
add("a_quotes", "a_choose", ["كيف تختار شركة موثوقة"], "خلاصة", "");

// D68: صفحات المناطق والأحياء أُلغيت بقرار العميل (لا صفحات فرعية تحت النقل داخل الرياض)، ودُمج محتواها في صفحة الخدمة
const links = L.filter((l) => !pages[l.s].dropped && !pages[l.t].dropped);
module.exports = { pages, header, footer, links };
