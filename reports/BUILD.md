# دليل العمل على موقع شركة الناقل

> **جذر المشروع هو الموقع نفسه** (القرار D59). كل صفحة ملف HTML ثابت كامل في مسار رابطها، مثل `services/furniture-packing/index.html`. لا يوجد مجلد مصدر ومجلد ناتج.

## 1. شكل الملفات

```
index.html                    الصفحة الرئيسية
404.html
about/  services/  moving-from-riyadh/  blog/  contact/ ...   مجلد لكل صفحة فيه index.html
navbar.html                   القائمة العلوية: تُعدَّل هنا مرة واحدة
footer.html                   شريط التواصل + التذييل + الأزرار العائمة: يُعدَّل هنا مرة واحدة
style.css                     ناتج Tailwind (لا يُعدَّل يدويًا)
tailwind.config.js            ألوان وقياسات الهوية
assets/css/tailwind.css       مصدر CSS (المكونات: الأزرار، البطاقات...)
assets/js/main.js             قائمة الموبايل + نموذج واتساب
assets/fonts/                 خط Cairo (ترخيص OFL)
assets/images/                الصور
.htaccess  robots.txt  sitemap.xml  favicon.ico
vercel.json                   إعدادات نسخة Vercel (ينشر dist/ فقط)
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
| `npm test` | يفتح كل الصفحات في متصفح حقيقي على 4 مقاسات، ويختبر القائمة والنموذج والأزرار |
| `npm run release` | **قبل كل رفع**: بناء النشر + الفحص + اختبار المتصفح. يتوقف عند أي مشكلة |
| `npm run export` | ينسخ ملفات الموقع فقط إلى `dist/` (يستخدمه Vercel) |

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

**كل ما عدا ذلك داخل `<main>` تكتبه وتعدّله مباشرة في الصفحة**، والبناء يرتب الأسطر والإزاحة تلقائيًا (`scripts/format.js`). تشغيل الأمر مرتين لا يغير شيئًا (مُختبر).

## 4. علامات المسودة

| العلامة | المعنى |
|---|---|
| `<span class="todo-block" data-todo="Q8">[Q8] الوصف</span>` | بيان ناقص من الشركة |
| `<span class="confirm" data-confirm>نص</span>` | التزام أو ادعاء يحتاج تأكيد الشركة. بعد التأكيد: احذف الـ span واترك النص |

وجود أي منهما يمنع النشر (`check:prod`).

## 5. حالات الصفحات (`status` في scripts/pages.json)

`planned` لم تُكتب · `conditional` تنتظر بيانًا (dep) · `draft` موجودة للمراجعة · `ready` منشورة.

## 6. إضافة صفحة

1. سجّلها في `scripts/pages.json`: معرّف، ومسار، وأب، وTitle ووصف فريدان، والحالة `planned`.
2. `npm run new -- المعرّف` ينشئ الملف بالتصميم الحالي ويحوّل الحالة إلى `draft`.
3. اكتب المحتوى داخل `<main>`، ثم `npm run build && npm run check`.
4. بعد اعتماد المحتوى: `status: "ready"` وحدّث `lastmod`، ثم `npm run release`.

**عند تغيير رابط صفحة منشورة:** أضف تحويل 301 في `.htaccess` بين علامتي `redirects:start` و`redirects:end` (البناء يحتفظ به).

## 7. الرفع إلى Hostinger

الموقع على Hostinger = محتوى المستودع (الفرع main):

1. `npm run release` بلا أخطاء.
2. `git add -A && git commit -m "وصف التعديل" && git push`.
3. من hPanel ← Git ← Deploy (أو تلقائيًا إن كان Auto Deployment مفعّلًا).

عند الرفع اليدوي: ارفع محتوى `dist/` بعد `npm run export`، **مع ملف `.htaccess`** من الجذر.
ملفات `scripts/` و`reports/` وغيرها من ملفات التطوير محجوبة في `.htaccess` (404).

وسم Google Search Console محفوظ في `scripts/site.json` (`googleVerification`). لا تضفه في index.html لأن البناء يستبدل `<head>`.

## 8. قواعد أداء من القياس (D58)

لا ظلال ضبابية كبيرة، ولا تسطير متموج (سببا TBT حتى 6 ثوانٍ)، ولا صور في أعلى الرئيسية (عنصر LCP نصي).
