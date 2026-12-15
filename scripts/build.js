#!/usr/bin/env node
// تحديث الموقع الثابت في مكانه (جذر المشروع = الموقع). كل صفحة ملف HTML كامل يُعدَّل مباشرة.
// هذا السكربت يحدّث فقط:
//   1) <head> كاملًا من scripts/pages.json (Title، Meta، Canonical، Schema، CSS/JS)
//   2) الكتل بين العلامات:  <!-- @navbar --> <!-- @footer --> <!-- @breadcrumb --> <!-- @cards ... -->  وتنتهي بـ <!-- @end -->
//      navbar.html و footer.html يُكتبان مرة واحدة ويُنسخان داخل كل صفحة (لا JS fetch: الروابط في HTML لـ Google)
//   3) روابط الهاتف وواتساب وبيانات الشركة من scripts/site.json (data-tel، data-wa، data-site)
//   4) الروابط الداخلية: رابط لصفحة غير منشورة يتحول نصًا، ويعود رابطًا تلقائيًا عند نشرها
//   5) تنسيق HTML داخل <main> (scripts/format.js) دون تغيير الشكل
//   6) style.css (Tailwind) و sitemap.xml و robots.txt و .htaccess
// الاستخدام:  npm run build        (التطوير: الصفحات ready + draft)
//             npm run build:prod   (النشر: ready فقط، والمسودات noindex ومحجوبة 404 في .htaccess)
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const { parse } = require("node-html-parser");

const ROOT = path.resolve(__dirname, "..");
const PROD = process.argv.includes("--prod");
const { esc, missing, telHref, waHref, abs } = require("./helpers.js");
const schema = require("./schema.js");
const icon = require("./icons.js");
const { formatMain } = require("./format.js");

const site = JSON.parse(fs.readFileSync(path.join(__dirname, "site.json"), "utf8"));
const allPages = JSON.parse(fs.readFileSync(path.join(__dirname, "pages.json"), "utf8")).pages;
const all = new Map(allPages.map((p) => [p.id, p]));
const byPath = new Map(allPages.map((p) => [p.path, p]));

const errors = [];
const missingAll = new Set();
const unconfirmed = new Set();

/* ---------- 1. ملفات الصفحات الموجودة في الجذر ---------- */
const SKIP = new Set(["node_modules", "reports", "scripts", "assets", "dist", ".cache", ".vscode", ".git"]);
const fileOf = (p) => path.join(ROOT, p.path === "/404.html" ? "404.html" : p.path, p.path === "/404.html" ? "" : "index.html");
const found = [];
(function walk(dir) {
  for (const n of fs.readdirSync(dir)) {
    const f = path.join(dir, n);
    if (fs.statSync(f).isDirectory()) { if (!SKIP.has(n)) walk(f); continue; }
    if (n !== "index.html" && !(dir === ROOT && n === "404.html")) continue;
    found.push(f);
  }
})(ROOT);
for (const f of found) {
  const rel = "/" + path.relative(ROOT, f).replace(/\\/g, "/");
  const url = rel === "/404.html" ? rel : rel.replace(/index\.html$/, "");
  if (!byPath.has(url)) errors.push(`صفحة غير مسجلة في scripts/pages.json: ${url}`);
}

const allowed = PROD ? ["ready"] : ["ready", "draft"];
// "منشورة" = مسموح بحالتها + ملفها موجود. القوائم والبطاقات والـ Sitemap والروابط تعتمد عليها فقط
const published = new Map(allPages.filter((p) => allowed.includes(p.status) && fs.existsSync(fileOf(p))).map((p) => [p.id, p]));
const existing = allPages.filter((p) => fs.existsSync(fileOf(p)));

/* ---------- 2. CSS + JS بأرقام إصدار للتخزين المؤقت الطويل ---------- */
const hash = (buf) => crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10);
const twCli = path.join(ROOT, "node_modules/@tailwindcss/cli/dist/index.mjs");
execFileSync(process.execPath, [twCli, "-i", path.join(ROOT, "assets/css/tailwind.css"), "-o", path.join(ROOT, "style.css"), "--minify"], { cwd: ROOT, stdio: ["ignore", "ignore", "pipe"] });
const cssVer = hash(fs.readFileSync(path.join(ROOT, "style.css")));
const jsVer = hash(fs.readFileSync(path.join(ROOT, "assets/js/main.js")));
const HAS_FAVICON = fs.existsSync(path.join(ROOT, "favicon.ico"));
if (!HAS_FAVICON) { missingAll.add("Q10: الشعار (لتوليد favicon.ico وشعار Schema)"); if (PROD) errors.push("favicon.ico غير موجود في الجذر (يحتاج الشعار Q10)"); }

/* ---------- 3. الكتل المولّدة ---------- */
const navbarSrc = fs.readFileSync(path.join(ROOT, "navbar.html"), "utf8");
const footerSrc = fs.readFileSync(path.join(ROOT, "footer.html"), "utf8");
// عنصر عليه data-page لصفحة غير منشورة يُحذف من القائمة والتذييل (لا روابط لصفحات غير موجودة)
function filterPartial(html) {
  const root = parse(html, { comment: false }); // تعليقات الملف لا تُنسخ للصفحات
  for (const el of root.querySelectorAll("[data-page]")) if (!published.has(el.getAttribute("data-page"))) el.remove();
  return root.toString().trim();
}
const navbarHtml = filterPartial(navbarSrc);
const footerHtml = filterPartial(footerSrc);

function trail(p) {
  const out = [];
  let cur = p;
  while (cur) {
    out.unshift(cur);
    cur = cur.parent ? all.get(cur.parent) : null;
  }
  return out;
}
function breadcrumbHtml(p) {
  const items = trail(p);
  if (items.length < 2) return "";
  return `<nav aria-label="مسار التنقل" class="container-site pt-5 text-sm text-muted"><ol class="flex flex-wrap items-center gap-x-2">${items
    .map((t, i) => (i === items.length - 1 ? `<li aria-current="page" class="text-primary">${esc(t.crumb)}</li>` : `<li><a href="${t.path}" class="text-muted">${esc(t.crumb)}</a></li><li aria-hidden="true">‹</li>`))
    .join("")}</ol></nav>`;
}
// بطاقات روابط: <!-- @cards da,pk,st | نص الزر | أعمدة -->  ("children" = أبناء الصفحة، "articles:3" = أحدث المقالات)
function cardsHtml(p, args) {
  const [list, more = "التفاصيل", cols = "md:grid-cols-2 lg:grid-cols-3"] = args.split("|").map((s) => s.trim());
  let ids;
  if (list === "children") ids = [...published.values()].filter((x) => x.parent === p.id).map((x) => x.id);
  else if (list.startsWith("articles")) ids = [...published.values()].filter((x) => x.type === "article").sort((a, b) => (b.published || "").localeCompare(a.published || "")).slice(0, Number(list.split(":")[1] || 3)).map((x) => x.id);
  else ids = list.split(",").map((s) => s.trim());
  for (const id of ids) if (!all.has(id)) errors.push(`[${p.path}] @cards: معرّف غير موجود ${id}`);
  const items = ids.map((id) => published.get(id)).filter(Boolean);
  if (!items.length) return "";
  return `<ul class="mt-8 grid gap-5 ${cols}">${items
    .map((t) => `\n<li><a class="card h-full" href="${t.path}">${t.icon && icon[t.icon] ? `<span class="card-icon">${icon[t.icon]}</span>` : ""}<strong class="block text-[20px] font-extrabold leading-snug">${esc(t.nav || t.crumb)}</strong>${t.card ? `<span class="mt-2 block text-[15.5px] leading-7 text-muted">${esc(t.card)}</span>` : ""}<span class="card-more">${esc(more)} ←</span></a></li>`)
    .join("")}</ul>`;
}

// صورة المشاركة (og:image) وصورة المقال في Schema: أكبر نسخة من أول صورة محتوى في <main>، وإلا الصورة الافتراضية
const DEFAULT_IMAGE = { src: "/assets/images/packed-majlis-living-room-960.webp", width: 960, height: 730, alt: "عفش مغلف بالكامل وجاهز للنقل" };
function shareImage(root) {
  const img = root.querySelectorAll("main img").find((i) => /\.(webp|jpe?g|png)$/.test(i.getAttribute("src") || "") && !/logo/.test(i.getAttribute("src")));
  if (!img) return DEFAULT_IMAGE;
  const w0 = Number(img.getAttribute("width")), h0 = Number(img.getAttribute("height"));
  let best = { src: img.getAttribute("src"), w: w0 };
  for (const c of (img.getAttribute("srcset") || "").split(",")) {
    const [src, d] = c.trim().split(/\s+/);
    const w = parseInt(d, 10);
    if (src && w > best.w) best = { src, w };
  }
  return { src: best.src, width: best.w, height: Math.round((h0 * best.w) / w0), alt: img.getAttribute("alt") || DEFAULT_IMAGE.alt };
}

function headHtml(ctx, schemaJson) {
  const p = ctx.page;
  const canonical = abs(ctx, p.path);
  const isErr = p.type === "error";
  const noindex = p.noindex || !published.has(p.id);
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
${p.description ? `<meta name="description" content="${esc(p.description)}">` : ""}
${isErr ? "" : `<link rel="canonical" href="${esc(canonical)}">`}
${noindex ? '<meta name="robots" content="noindex">' : ""}
<link rel="preload" href="/assets/fonts/cairo-arabic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${cssVer}">
<meta name="theme-color" content="#102d31">
${p.id === "home" && site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : ""}
${isErr ? "" : `<meta property="og:type" content="${p.type === "article" ? "article" : "website"}">
<meta property="og:locale" content="ar_SA">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(p.title)}">
${p.description ? `<meta property="og:description" content="${esc(p.description)}">` : ""}
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(abs(ctx, ctx.image.src))}">
<meta property="og:image:width" content="${ctx.image.width}">
<meta property="og:image:height" content="${ctx.image.height}">
<meta property="og:image:alt" content="${esc(ctx.image.alt)}">
${p.type === "article" && p.published ? `<meta property="article:published_time" content="${p.published}">
<meta property="article:modified_time" content="${p.lastmod || p.published}">` : ""}
<meta name="twitter:card" content="summary_large_image">`}
${HAS_FAVICON ? `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/images/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">` : '<link rel="icon" href="data:,">'}
${schemaJson ? `<script type="application/ld+json">${schemaJson}</script>` : ""}
<script src="/assets/js/main.js?v=${jsVer}" defer></script>
</head>`.replace(/\n{2,}/g, "\n");
}

/* ---------- 4. بيانات الشركة والروابط داخل الصفحة ---------- */
function applyData(ctx, root) {
  for (const a of root.querySelectorAll("[data-tel]")) a.setAttribute("href", telHref(ctx));
  for (const a of root.querySelectorAll("[data-wa]")) a.setAttribute("href", waHref(ctx, a.getAttribute("data-wa") || undefined));
  for (const f of root.querySelectorAll("form[data-wa-form]")) f.setAttribute("action", site.whatsapp ? `https://wa.me/${site.whatsapp}` : (missing(ctx, "Q2", "رقم واتساب"), "#todo-Q2"));
  const Q = { phoneDisplay: "Q2", email: "Q2", hoursDisplay: "Q4", cr: "Q5", vat: "Q5", foundingYear: "Q13", areaServedText: "Q3" };
  for (const el of root.querySelectorAll("[data-site]")) {
    const key = el.getAttribute("data-site");
    const v = site[key];
    if (v === null || v === undefined || v === "") {
      missing(ctx, Q[key] || "Q?", el.getAttribute("data-label") || key);
      el.setAttribute("class", "todo");
      el.set_content(`[${Q[key] || "Q?"}: ${esc(el.getAttribute("data-label") || key)}]`);
    } else {
      el.removeAttribute("class");
      el.set_content(esc(v));
    }
  }
  // علامات المحتوى الثابتة في الصفحة: تُحسب في التقرير ويفشل فحص النشر بوجودها
  for (const el of root.querySelectorAll("[data-todo]")) missing(ctx, el.getAttribute("data-todo"), el.text.replace(/^\[[^\]]*\]\s*/, "").trim().slice(0, 90));
  for (const el of root.querySelectorAll("[data-confirm]")) { unconfirmed.add(el.text.trim()); if (PROD) errors.push(`[${ctx.page.path}] ادعاء غير مؤكد: «${el.text.trim()}»`); }

  // أقسام مشروطة: data-if="id1,id2" تظهر إن كانت إحدى الصفحات منشورة ("articles" = يوجد مقال منشور)، وإلا hidden
  for (const el of root.querySelectorAll("[data-if]")) {
    const ok = el.getAttribute("data-if").split(",").some((id) => (id.trim() === "articles" ? [...published.values()].some((x) => x.type === "article") : published.has(id.trim())));
    if (ok) el.removeAttribute("hidden"); else el.setAttribute("hidden", "");
  }

  // الروابط الداخلية داخل <main> فقط: صفحة غير منشورة ← نص، ومنشورة ← رابط
  const main = root.querySelector("main");
  if (!main) return;
  for (const a of main.querySelectorAll("a[href^='/']")) {
    const href = a.getAttribute("href").split("#")[0];
    const t = byPath.get(href);
    if (t && !published.has(t.id)) {
      ctx.pendingLinks.push(t.id);
      const cls = a.getAttribute("class");
      a.replaceWith(`<span data-link="${esc(a.getAttribute("href"))}"${cls ? ` class="${esc(cls)}"` : ""}>${a.innerHTML}</span>`);
    }
  }
  for (const s of main.querySelectorAll("span[data-link]")) {
    const href = s.getAttribute("data-link");
    const t = byPath.get(href.split("#")[0]);
    if (!t) { errors.push(`[${ctx.page.path}] رابط لصفحة غير مسجلة: ${href}`); continue; }
    if (published.has(t.id)) {
      const cls = s.getAttribute("class");
      s.replaceWith(`<a href="${esc(href)}"${cls ? ` class="${esc(cls)}"` : ""}>${s.innerHTML}</a>`);
    } else ctx.pendingLinks.push(t.id);
  }
}

/* ---------- 5. معالجة كل صفحة موجودة ---------- */
const report = [];
const BLOCK = /(<!--\s*@(navbar|footer|breadcrumb|cards)([^>]*?)-->)[\s\S]*?<!--\s*@end\s*-->/g;
for (const p of existing) {
  const file = fileOf(p);
  const before = fs.readFileSync(file, "utf8");
  const ctx = { site, page: p, prod: PROD, errors, missing: new Set(), pendingLinks: [] };

  let html = before.replace(BLOCK, (m, open, name, args) => {
    let inner = "";
    if (name === "navbar") inner = (p.status === "draft" && !PROD ? '<div class="draft-banner" role="note">مسودة للمراجعة: لن تُنشر قبل اعتماد محتواها</div>\n' : "") + navbarHtml;
    else if (name === "footer") inner = footerHtml;
    else if (name === "breadcrumb") inner = breadcrumbHtml(p);
    else if (name === "cards") inner = cardsHtml(p, args.trim());
    return `${open}\n${inner}\n<!-- @end -->`;
  });

  const root = parse(html, { comment: true });
  applyData(ctx, root);
  const h1s = root.querySelectorAll("h1");
  ctx.image = p.ogImage || shareImage(root);
  const pageForSchema = { ...p, h1: h1s[0] ? h1s[0].text.trim() : p.h1 };
  const schemaJson = schema.build({ ...ctx, page: pageForSchema }, trail(p));
  const headEl = root.querySelector("head");
  if (!headEl) { errors.push(`[${p.path}] لا يوجد <head>`); continue; }
  headEl.replaceWith(headHtml(ctx, schemaJson));
  const mainEl = root.querySelector("main");
  if (mainEl) mainEl.replaceWith(formatMain(mainEl));
  html = root.toString();
  if (!/^<!DOCTYPE html>/i.test(html.trimStart())) html = "<!DOCTYPE html>\n" + html.trimStart();

  if (html !== before) fs.writeFileSync(file, html);
  ctx.missing.forEach((m) => missingAll.add(m));
  report.push({ path: p.path, status: p.status, live: published.has(p.id), bytes: Buffer.byteLength(html), missing: ctx.missing.size, pending: [...new Set(ctx.pendingLinks)], changed: html !== before });
}

/* ---------- 6. sitemap.xml + robots.txt + .htaccess ---------- */
const gctx = { site, page: null, prod: PROD, errors, missing: new Set() };
const indexable = [...published.values()].filter((p) => !p.noindex && p.type !== "error");
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${esc(abs(gctx, p.path))}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${abs(gctx, "/sitemap.xml")}\n`);

// .htaccess: يُولّد من القالب، مع الحفاظ على التحويلات اليدوية بين علامتي redirects
const htPath = path.join(ROOT, ".htaccess");
const oldHt = fs.existsSync(htPath) ? fs.readFileSync(htPath, "utf8") : "";
const keep = (oldHt.match(/# redirects:start\r?\n([\s\S]*?)# redirects:end/) || [, "# RewriteRule ^old-path/?$ /new-path/ [L,R=301]\n"])[1];
const host = site.domain ? new URL(site.domain).host : "domain.invalid";
// الصفحات الموجودة غير المنشورة (مسودات في وضع النشر) تُرجع 404 للزوار وGoogle
const hidden = existing.filter((p) => !published.has(p.id) && p.type !== "error").map((p) => `RewriteRule ${p.path === "/" ? "^$" : "^" + p.path.slice(1).replace(/[.]/g, "\\.") + "?$"} - [R=404,L]`).join("\n");
const ht = fs.readFileSync(path.join(__dirname, "htaccess.tpl"), "utf8")
  .replace(/\{\{HOST\}\}/g, host)
  .replace("{{REDIRECTS}}", keep.trimEnd())
  .replace("{{HIDDEN}}", hidden || "# لا توجد صفحات محجوبة");
fs.writeFileSync(htPath, ht);
gctx.missing.forEach((m) => missingAll.add(m));

/* ---------- 7. التقرير ---------- */
const kb = (n) => (n / 1024).toFixed(1) + "KB";
console.log(`\nتحديث الموقع (${PROD ? "وضع النشر" : "وضع التطوير"}): ${existing.length} صفحات موجودة، منها ${published.size} منشورة`);
console.log(`style.css ${kb(fs.statSync(path.join(ROOT, "style.css")).size)} | main.js ${kb(fs.statSync(path.join(ROOT, "assets/js/main.js")).size)}`);
for (const r of report) console.log(`  ${(r.live ? "✓" : "·")} ${r.status.padEnd(5)} ${r.path.padEnd(40)} ${kb(r.bytes).padStart(8)}${r.missing ? `  ناقص: ${r.missing}` : ""}${r.pending.length ? `  روابط تنتظر: ${r.pending.join(", ")}` : ""}`);
const notYet = allPages.filter((p) => !fs.existsSync(fileOf(p)));
if (notYet.length) console.log(`\nمسجلة ولم تُنشأ بعد: ${notYet.map((p) => p.id).join(", ")}`);
if (missingAll.size) console.log(`\nبيانات ناقصة من الشركة (${missingAll.size}):\n  ` + [...missingAll].sort().join("\n  "));
if (unconfirmed.size) console.log(`\nادعاءات تحتاج تأكيد الشركة (${unconfirmed.size}):\n  ` + [...unconfirmed].join("\n  "));
if (errors.length) {
  console.error(`\n✗ ${new Set(errors).size} خطأ:\n  ` + [...new Set(errors)].join("\n  "));
  if (PROD) { console.error("\nالموقع غير جاهز للرفع."); process.exit(1); }
}
console.log("\n✓ تم. للفحص: npm run check");
