#!/usr/bin/env node
// إنشاء صفحة جديدة ثابتة من سجلها في scripts/pages.json:  npm run new -- pk
// يكتب {path}/index.html بالهيكل المشترك (القسم العلوي + مسار التنقل + علامات navbar/footer)
// ثم يُكتب المحتوى داخل <main> مباشرة، ويُشغَّل npm run build.
"use strict";
const fs = require("fs");
const path = require("path");
const icon = require("./icons.js");

const id = process.argv[2];
const pagesFile = path.join(__dirname, "pages.json");
const data = JSON.parse(fs.readFileSync(pagesFile, "utf8"));
const p = data.pages.find((x) => x.id === id);
if (!p) { console.error(`لا توجد صفحة بالمعرّف "${id}" في scripts/pages.json`); process.exit(1); }
const file = path.join(__dirname, "..", p.path, "index.html");
if (fs.existsSync(file)) { console.error(`الصفحة موجودة بالفعل: ${p.path}`); process.exit(1); }

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const route = `<svg class="route-line" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M-20 420C200 380 260 220 460 240S760 380 900 220 1100 80 1240 120" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" vector-effect="non-scaling-stroke"/><path d="M-20 120C180 160 300 60 520 90S820 200 1240 40" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 10" vector-effect="non-scaling-stroke"/><circle cx="460" cy="240" r="7" fill="#e9a23b"/><circle cx="900" cy="220" r="7" fill="#e9a23b"/></svg>`;
const article = p.type === "article";

const top = article
  ? `<!-- @breadcrumb -->
<!-- @end -->
<article class="container-site py-8">
  <header class="max-w-[70ch]">
    <h1 class="text-[30px] leading-[1.3] lg:text-[42px]">${esc(p.h1)}</h1>
    <p class="mt-3 text-sm text-muted">بقلم فريق شركة الناقل، من خبرتنا في نقل العفش بالرياض منذ 2015</p>
  </header>
  <div class="prose-ar mt-8">
    <!-- المحتوى هنا -->
  </div>
</article>`
  : `<section class="relative overflow-hidden bg-primary text-white">
  ${route}
  <div class="container-site relative py-10 lg:py-14">
    <h1 class="text-[30px] leading-[1.3] lg:text-[44px]">${esc(p.h1)}</h1>
    <p class="mt-4 max-w-2xl text-lg text-soft-ink">${esc(p.lead || "")}</p>
    <div class="mt-6 flex flex-wrap gap-3">
      <a data-wa${p.waMessage ? `="${esc(p.waMessage)}"` : ""} href="#" class="btn btn-accent" rel="noopener">${icon.whatsapp}اطلب عرض سعر عبر واتساب</a>
      <a data-tel href="#" class="btn btn-ghost">${icon.phone}اتصل الآن</a>
    </div>
  </div>
</section>
<!-- @breadcrumb -->
<!-- @end -->
<div class="container-site py-10">
  <div class="prose-ar">
    <!-- المحتوى هنا -->
  </div>
</div>`;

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
if (p.status === "planned") { p.status = "draft"; fs.writeFileSync(pagesFile, JSON.stringify(data, null, 1) + "\n"); }
console.log(`✓ أُنشئت ${p.path}index.html (الحالة: draft). اكتب المحتوى داخل <main> ثم: npm run build`);
