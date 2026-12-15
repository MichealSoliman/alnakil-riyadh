# موقع شركة الناقل

موقع ثابت (HTML + Tailwind CSS + JavaScript بسيط) على https://alnaaqel.com

```bash
npm install        # مرة واحدة
npm run serve      # معاينة على http://localhost:8080
npm run build      # بعد أي تعديل
npm run release    # قبل كل رفع: بناء + فحص + اختبار في المتصفح
```

| أريد تعديل | الملف |
|---|---|
| نص صفحة | `index.html` في مجلد الصفحة، داخل `<main>` |
| القائمة أو التذييل | `navbar.html` و`footer.html` |
| الهاتف والبيانات | `scripts/site.json` |
| عنوان الصفحة ووصفها في Google | `scripts/pages.json` |
| الألوان / المكونات | `tailwind.config.js` / `assets/css/tailwind.css` |

الدليل الكامل: [reports/BUILD.md](reports/BUILD.md) · مرجع المشروع: [reports/PROJECT_MASTER.md](reports/PROJECT_MASTER.md)
