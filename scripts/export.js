// نسخ ملفات الموقع فقط (بلا scripts وreports وnode_modules) إلى مجلد dist/ للرفع على Vercel.
// الاستخدام: npm run build && node scripts/export.js   (Hostinger لا يحتاجه: الجذر نفسه هو الموقع)
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "dist");
const { pages } = require("./pages.json");

fs.rmSync(OUT, { recursive: true, force: true });

const copy = (rel) => {
  const src = path.join(ROOT, rel);
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
  fs.cpSync(src, path.join(OUT, rel), { recursive: true });
  return 1;
};

let n = 0;
// الصفحات الموجودة فعلًا كما في pages.json
for (const p of pages) n += copy(p.path.endsWith("/") ? path.join(p.path, "index.html").slice(1) : p.path.slice(1));
// الملفات العامة
for (const f of ["style.css", "robots.txt", "sitemap.xml", "favicon.ico", "404.html", "assets/fonts", "assets/images", "assets/js"]) copy(f);

console.log(`dist/: ${n} صفحات + الأصول`);
