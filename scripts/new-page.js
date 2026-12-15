#!/usr/bin/env node
// إنشاء صفحة جديدة ثابتة من سجلها في scripts/pages.json:  npm run new -- pk
// يكتب {path}/index.html بالهيكل المشترك (القسم العلوي + مسار التنقل + علامات navbar/footer)
// ثم يُكتب المحتوى داخل <main> مباشرة، ويُشغَّل npm run build.
"use strict";
const fs = require("fs");
const path = require("path");
const icon = require("./icons.js");
const { esc } = require("./helpers.js");

const id = process.argv[2];
const pagesFile = path.join(__dirname, "pages.json");
const data = JSON.parse(fs.readFileSync(pagesFile, "utf8"));
const p = data.pages.find((x) => x.id === id);
if (!p) { console.error(`لا توجد صفحة بالمعرّف "${id}" في scripts/pages.json`); process.exit(1); }
const file = path.join(__dirname, "..", p.path, "index.html");
if (fs.existsSync(file)) { console.error(`الصفحة موجودة بالفعل: ${p.path}`); process.exit(1); }

const route = `<svg class="route-line" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M-20 420C200 380 260 220 460 240S760 380 900 220 1100 80 1240 120" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" vector-effect="non-scaling-stroke"/><path d="M-20 120C180 160 300 60 520 90S820 200 1240 40" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 10" vector-effect="non-scaling-stroke"/><circle cx="460" cy="240" r="7" fill="#e9a23b"/><circle cx="900" cy="220" r="7" fill="#e9a23b"/></svg>`;
const article = p.type === "article";

const top = article
  ? `<section class="page-hero">
  ${route}
  <div class="container-site relative py-12 lg:py-16">
    <p class="kicker">المدونة</p>
    <h1>${esc(p.h1)}</h1>
    <p class="hero-lead max-w-3xl">${esc(p.lead || "")}</p>
    <p class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-soft-ink"><span>بقلم فريق شركة الناقل</span><span>شركة نقل عفش بالرياض منذ 2015</span></p>
  </div>
</section>
<!-- @breadcrumb -->
<!-- @end -->
<div class="container-site py-12 lg:py-16">
  <article class="prose-ar">
    <!-- المحتوى هنا -->
  </article>
</div>`
  : `<section class="page-hero">
  ${route}
  <div class="container-site relative pt-12 pb-20 lg:pt-16 lg:pb-24">
    <h1>${esc(p.h1)}</h1>
    <p class="hero-lead">${esc(p.lead || "")}</p>
    <div class="mt-8 flex flex-wrap gap-3">
      <a data-wa${p.waMessage ? `="${esc(p.waMessage)}"` : ""} href="#" class="btn btn-accent btn-lg" rel="noopener">${icon.whatsapp}اطلب عرض سعر عبر واتساب</a>
      <a data-tel href="#" class="btn btn-ghost btn-lg">${icon.phone}اتصل الآن</a>
    </div>
  </div>
</section>
<!-- @breadcrumb -->
<!-- @end -->
<section class="section">
  <div class="container-site">
    <h2 class="section-title">عنوان القسم</h2>
    <!-- المحتوى هنا -->
  </div>
</section>`;

fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
</head>
<body>
<!-- @navbar -->
<!-- @end -->
<main id="main">
${top}
</main>
<!-- @footer -->
<!-- @end -->
</body>
</html>
`);
if (p.status === "planned") { p.status = "draft"; fs.writeFileSync(pagesFile, JSON.stringify(data, null, 2) + "\n"); }
console.log(`✓ أُنشئت ${p.path}index.html (الحالة: draft). اكتب المحتوى داخل <main> ثم: npm run build`);
