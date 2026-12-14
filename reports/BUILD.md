# دليل العمل على موقع شركة الناقل

> **جذر المشروع هو الموقع نفسه** (القرار D59). كل صفحة ملف HTML ثابت كامل في مسار رابطها، مثل `services/furniture-packing/index.html`. لا يوجد مجلد مصدر ومجلد ناتج.

## 1. شكل الملفات

```
index.html                    الصفحة الرئيسية
404.html
about/  services/  moving-within-riyadh/  contact/ ...   مجلد لكل صفحة فيه index.html
navbar.html                   القائمة العلوية: تُعدَّل هنا مرة واحدة
footer.html                   شريط التواصل + التذييل + شريط الموبايل: يُعدَّل هنا مرة واحدة
style.css                     ناتج Tailwind (لا يُعدَّل يدويًا)
tailwind.config.js            ألوان وقياسات الهوية
assets/css/tailwind.css       مصدر CSS (المكونات: الأزرار، البطاقات...)
assets/js/main.js             قائمة الموبايل + نموذج واتساب
assets/fonts/                 خط Cairo (ترخيص OFL)
assets/images/                الصور
.htaccess  robots.txt  sitemap.xml  favicon.ico
package.json
scripts/                      أدوات التحديث والفحص + site.json + pages.json (لا تُرفع)
reports/                      ملفات التخطيط والتقارير (لا تُرفع)
```

## 2. الأوامر

| الأمر | ماذا يفعل |
|---|---|
| `npm install` | مرة واحدة: تثبيت Tailwind وأداة الفحص |
| `npm run build` | يحدّث كل الصفحات في مكانها: Header وFooter من navbar.html وfooter.html، و`<head>`، والأرقام، وstyle.css، والـ Sitemap |
| `npm run check` | فحص SEO والجودة |
| `npm run serve` | معاينة على http://localhost:8080 |
| `npm run build:prod` ثم `npm run check:prod` | **قبل الرفع**: المسودات تصبح noindex ومحجوبة 404، ويتوقف عند أي بيان ناقص |

## 3. ماذا يحدّث `npm run build` داخل كل صفحة

| الجزء | مصدره | ملاحظة |
|---|---|---|
| `<head>` كاملًا | `scripts/pages.json` | Title، وMeta، وCanonical، وSchema، وOpen Graph. **لا تعدّل head في الصفحة**: يُستبدل |
| بين `<!-- @navbar -->` و`<!-- @end -->` | `navbar.html` | عناصر `data-page` لصفحات غير منشورة تُحذف تلقائيًا |
| بين `<!-- @footer -->` و`<!-- @end -->` | `footer.html` | |
| بين `<!-- @breadcrumb -->` و`<!-- @end -->` | `pages.json` (الأب) | مطابق لـ BreadcrumbList |
| بين `<!-- @cards da,pk \| نص الزر \| أعمدة -->` و`<!-- @end -->` | `pages.json` | `children` = أبناء الصفحة، `articles:3` = أحدث المقالات |
| `<a data-tel>` و`<a data-wa="رسالة">` و`<form data-wa-form>` | `scripts/site.json` | الرقم في مكان واحد |
| `<span data-site="cr" data-label="...">` | `scripts/site.json` | |
| `data-if="articles"` | الصفحات المنشورة | القسم مخفي (`hidden`) حتى تُنشر صفحاته |
| روابط `<a href="/x/">` داخل `<main>` | حالة الصفحة | لصفحة غير منشورة تتحول نصًا `<span data-link>`، وتعود رابطًا تلقائيًا عند نشرها |

**كل ما عدا ذلك داخل `<main>` تكتبه وتعدّله مباشرة في الصفحة.** تشغيل الأمر مرتين لا يغير شيئًا (مُختبر).

## 4. علامات المسودة

| العلامة | المعنى |
|---|---|
| `<span class="todo-block" data-todo="Q8">[Q8] الوصف</span>` | بيان ناقص من الشركة |
| `<span class="confirm" data-confirm>نص</span>` | التزام أو ادعاء يحتاج تأكيد الشركة. بعد التأكيد: احذف الـ span واترك النص |

وجود أي منهما يمنع النشر (`check:prod`).

## 5. حالات الصفحات (`status` في scripts/pages.json)

`planned` لم تُكتب · `conditional` تنتظر بيانًا (dep) · `draft` موجودة للمراجعة · `ready` منشورة.

## 6. إضافة صفحة

1. سجّلها في `scripts/pages.json` (Title وMeta فريدة، والأب، والحالة `draft`).
2. انسخ صفحة من نفس النوع إلى مجلدها الجديد، وغيّر محتوى `<main>` فقط.
3. `npm run build && npm run check`.
4. بعد اعتماد المحتوى وخلوه من العلامات: `status: "ready"` وحدّث `lastmod`.

## 7. الرفع إلى Hostinger

بعد `npm run build:prod && npm run check:prod` بلا أخطاء، ارفع إلى `public_html`:
`index.html`، و`404.html`، ومجلدات الصفحات، و`assets/`، و`style.css`، و`.htaccess`، و`robots.txt`، و`sitemap.xml`، و`favicon.ico`.
**لا ترفع** `node_modules/` و`scripts/` و`reports/`. وإن رُفعت بالخطأ فـ `.htaccess` يحجبها (404)، ويحجب أيضًا `navbar.html` و`footer.html` و`package.json` و`tailwind.config.js`.

## 8. قواعد أداء من القياس (D58)

لا ظلال ضبابية كبيرة، ولا تسطير متموج (سببا TBT حتى 6 ثوانٍ)، ولا صور في أعلى الرئيسية (عنصر LCP نصي).
