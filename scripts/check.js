#!/usr/bin/env node
// فحص SEO والجودة على صفحات الموقع في الجذر (SITE_ARCHITECTURE §10، D39). شغّل npm run build قبله.
//   node scripts/check.js         فحص التطوير: الأخطاء البنيوية تفشل، ونواقص المحتوى تنبيهات
//   node scripts/check.js --prod   فحص الإنتاج: أي علامة نقص أو رابط مؤقت أو رابط مخطط غير منفذ = خطأ
"use strict";
const fs = require("fs");
const path = require("path");
const { parse } = require("node-html-parser");

const ROOT = path.resolve(__dirname, "..");
const DIST = ROOT; // جذر المشروع هو الموقع (D59)
const PROD = process.argv.includes("--prod");
const linkMap = require("../reports/research/linking/link_map.js");
const registry = JSON.parse(fs.readFileSync(path.join(__dirname, "pages.json"), "utf8")).pages;
const statusOf = new Map(registry.map((p) => [p.path, p.status]));
const SKIP = new Set(["node_modules", "reports", "scripts", "dist", "assets", ".cache", ".vscode", ".git"]);

const errors = [];
const warns = [];
const E = (f, m) => errors.push(`${f}: ${m}`);
const W = (f, m) => (PROD ? errors : warns).push(`${f}: ${m}`);

/* ---------- جمع الصفحات ---------- */
const files = [];
(function walk(d) {
  for (const n of fs.readdirSync(d)) {
    const f = path.join(d, n);
    if (fs.statSync(f).isDirectory()) { if (!SKIP.has(n)) walk(f); }
    else if (n === "index.html" || (d === DIST && n === "404.html")) files.push(f);
  }
})(DIST);

const urlOf = (f) => {
  const rel = "/" + path.relative(DIST, f).replace(/\\/g, "/");
  return rel.endsWith("/index.html") ? rel.slice(0, -10) : rel;
};
const exists = (u) => {
  const clean = u.split("#")[0].split("?")[0];
  if (!clean.startsWith("/")) return true;
  const f = path.join(DIST, decodeURIComponent(clean));
  if (clean.endsWith("/")) return fs.existsSync(path.join(f, "index.html"));
  return fs.existsSync(f) && fs.statSync(f).isFile();
};

const pages = new Map();
const titles = new Map();
const descs = new Map();
const inbound = new Map();
const drafts = new Set();

for (const f of files) {
  const url = urlOf(f);
  const html = fs.readFileSync(f, "utf8");
  const root = parse(html, { comment: false });
  const is404 = url === "/404.html";
  const status = statusOf.get(url);
  if (!status) { E(url, "صفحة غير مسجلة في scripts/pages.json"); continue; }
  // في وضع النشر: المسودات لا تُفحص كمحتوى، لكن يجب أن تكون noindex وخارج الـ Sitemap وغير مرتبطة
  if (PROD && status !== "ready") {
    if (!/<meta name="robots" content="noindex">/.test(html)) E(url, "مسودة بلا noindex: شغّل npm run build:prod");
    drafts.add(url);
    continue;
  }
  pages.set(url, { root, html, is404 });

  const htmlEl = root.querySelector("html");
  if (!htmlEl || htmlEl.getAttribute("lang") !== "ar" || htmlEl.getAttribute("dir") !== "rtl") E(url, 'يجب <html lang="ar" dir="rtl">');

  const title = root.querySelectorAll("title");
  if (title.length !== 1) E(url, `عدد وسوم title = ${title.length}`);
  const t = title[0] ? title[0].text.trim() : "";
  if (!t) E(url, "Title فارغ");
  if (t.length > 65) warns.push(`${url}: Title طويل (${t.length} حرفًا) وقد يُقتطع`);
  if (!is404) titles.set(t, [...(titles.get(t) || []), url]);

  const d = root.querySelector('meta[name="description"]');
  const dv = d ? d.getAttribute("content").trim() : "";
  if (!is404) {
    if (!dv) E(url, "Meta Description مفقود");
    else {
      if (dv.length < 70 || dv.length > 170) warns.push(`${url}: طول الوصف ${dv.length} (المفضل 70–160)`);
      descs.set(dv, [...(descs.get(dv) || []), url]);
    }
  }

  const h1 = root.querySelectorAll("h1");
  if (h1.length !== 1) E(url, `عدد H1 = ${h1.length} (المطلوب 1)`);

  // تسلسل العناوين داخل المحتوى: لا قفز (H2 ← H4)
  let last = 1;
  for (const h of root.querySelectorAll("main h1, main h2, main h3, main h4, main h5")) {
    const lvl = Number(h.tagName[1]);
    if (lvl > last + 1) warns.push(`${url}: قفز في العناوين من H${last} إلى H${lvl} («${h.text.trim().slice(0, 40)}»)`);
    last = lvl;
  }

  const robots = root.querySelector('meta[name="robots"]');
  const noindex = robots && /noindex/.test(robots.getAttribute("content"));
  if (is404 && !noindex) E(url, "صفحة 404 بلا noindex");
  if (!is404 && noindex) E(url, "صفحة قابلة للفهرسة عليها noindex");

  const canon = root.querySelectorAll('link[rel="canonical"]');
  if (!is404) {
    if (canon.length !== 1) E(url, `عدد canonical = ${canon.length}`);
    else {
      const href = canon[0].getAttribute("href");
      if (!/^https:\/\//.test(href)) E(url, "Canonical ليس رابطًا مطلقًا بـ https");
      else if (new URL(href).pathname !== url) E(url, `Canonical لا يشير للصفحة نفسها (${href})`);
    }
  }

  // الصور: alt + أبعاد (منع CLS)
  for (const img of root.querySelectorAll("img")) {
    const src = img.getAttribute("src");
    if (img.getAttribute("alt") === undefined) E(url, `صورة بلا alt: ${src}`);
    if (!img.getAttribute("width") || !img.getAttribute("height")) E(url, `صورة بلا width/height: ${src}`);
  }

  // الروابط
  let todoLinks = 0;
  for (const a of root.querySelectorAll("a")) {
    const href = a.getAttribute("href");
    if (href === undefined || href === "" || href === "#") { E(url, `رابط فارغ أو # («${a.text.trim().slice(0, 30)}»)`); continue; }
    if (href.startsWith("#todo")) { todoLinks++; continue; }
    if (href.startsWith("/")) {
      if (!exists(href)) E(url, `رابط داخلي مكسور: ${href}`);
      else if (drafts.has(href.split("#")[0]) || (PROD && statusOf.get(href.split("#")[0]) && statusOf.get(href.split("#")[0]) !== "ready")) E(url, `رابط لمسودة غير منشورة: ${href}`);
      else if (!href.split("#")[0].endsWith("/") && !/\.\w+$/.test(href.split("#")[0])) E(url, `رابط داخلي بلا شرطة أخيرة: ${href}`);
      // الروابط السياقية = داخل <main> فقط (لا القائمة ولا التذييل)
      if (a.closest("main")) {
        const tgt = href.split("#")[0];
        if (tgt !== url) inbound.set(tgt, new Set([...(inbound.get(tgt) || []), url]));
      }
    } else if (/^https?:/.test(href) && a.getAttribute("target") === "_blank" && !/noopener/.test(a.getAttribute("rel") || "")) {
      E(url, `رابط خارجي target=_blank بلا rel=noopener: ${href}`);
    }
  }

  if (todoLinks) W(url, `${todoLinks} رابط اتصال مؤقت (#todo) بانتظار Q2`);

  // JSON-LD: صالح، وبلا أنواع ممنوعة
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    let data;
    try { data = JSON.parse(s.text); } catch (e) { E(url, "JSON-LD غير صالح: " + e.message); continue; }
    const txt = JSON.stringify(data);
    for (const bad of ["FAQPage", "AggregateRating", "Review"]) if (txt.includes(`"${bad}"`)) E(url, `Schema ممنوع: ${bad} (D2/D3)`);
    const graph = data["@graph"] || [data];
    const bc = graph.find((g) => g["@type"] === "BreadcrumbList");
    const visible = root.querySelectorAll('nav[aria-label="مسار التنقل"] li:not([aria-hidden])');
    if (bc && bc.itemListElement.length !== visible.length) E(url, `BreadcrumbList (${bc.itemListElement.length}) لا يطابق المسار الظاهر (${visible.length})`);
    if (!is404 && url !== "/" && !bc) E(url, "BreadcrumbList مفقود");
  }

  // بقايا: علامات نقص، رموز قالب، أصول ناقصة
  const todos = (html.match(/data-todo="/g) || []).length;
  if (todos) W(url, `${todos} علامة بيانات ناقصة [Qx]`);
  const confirms = (html.match(/data-confirm/g) || []).length;
  if (confirms) W(url, `${confirms} ادعاء يحتاج تأكيد الشركة`);
  if (/\{\{[^}]*\}\}/.test(html)) E(url, "رموز قالب لم تُعالج {{...}}");
  if (/domain\.invalid|\.example[/"]/.test(html)) W(url, "النطاق مؤقت (.example) ويجب استبداله بالنطاق الحقيقي قبل النشر (Q1)");
  if (/class="draft-banner"/.test(html)) W(url, "صفحة مسودة");
  for (const m of html.matchAll(/(?:href|src)="(\/assets\/[^"?]+|\/style\.css|\/favicon\.ico)(?:\?[^"]*)?"/g)) if (!exists(m[1])) E(url, `ملف أصول غير موجود: ${m[1]}`);
  if (/style="/.test(html)) E(url, "سمة style مضمنة (تخالف CSP: style-src 'self')");
  if (/<script(?![^>]*(?:src=|type="application\/ld\+json"))[^>]*>/.test(html)) E(url, "سكربت مضمن (تخالف CSP: script-src 'self')");
}

/* ---------- فحوص على مستوى الموقع ---------- */
for (const [t, us] of titles) if (us.length > 1) E(us.join(" , "), `Title مكرر: ${t}`);
for (const [d, us] of descs) if (us.length > 1) E(us.join(" , "), `وصف مكرر: ${d.slice(0, 50)}…`);

// Sitemap = كل الصفحات القابلة للفهرسة، ولا غيرها
const sm = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const smUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const indexable = [...pages.keys()].filter((u) => !pages.get(u).is404);
for (const u of indexable) if (!smUrls.includes(u)) E("sitemap.xml", `صفحة مفقودة من الـ Sitemap: ${u}`);
for (const u of smUrls) if (!pages.has(u)) E("sitemap.xml", `رابط في الـ Sitemap بلا صفحة: ${u}`);
if (/<priority>|<changefreq>/.test(sm)) E("sitemap.xml", "priority/changefreq يتجاهلها Google ولا داعي لها");
const robots = fs.readFileSync(path.join(DIST, "robots.txt"), "utf8");
if (!/Sitemap:\s*https:\/\//.test(robots)) E("robots.txt", "سطر Sitemap مفقود أو غير مطلق");
if (/Disallow:\s*\/(assets|css|js)/i.test(robots)) E("robots.txt", "لا تحجب CSS/JS عن Google");

// الصفحات اليتيمة: كل صفحة (عدا الرئيسية و404) تحتاج رابطًا سياقيًا واحدًا على الأقل من <main> صفحة أخرى
for (const u of indexable) {
  if (u === "/") continue;
  const n = (inbound.get(u) || new Set()).size;
  if (n === 0) W(u, "صفحة يتيمة سياقيًا (لا روابط إليها من محتوى صفحات أخرى)");
  else if (n < 2 && u.split("/").filter(Boolean).length > 1) warns.push(`${u}: رابط سياقي واحد فقط إليها (المستهدف ≥ 2)`);
}

// مطابقة خريطة الروابط (D39): كل رابط مخطط بين صفحتين مبنيتين يجب أن يكون منفذًا في محتوى المصدر
let planned = 0, done = 0;
const missingLinks = [];
for (const l of linkMap.links) {
  const s = linkMap.pages[l.s], t = linkMap.pages[l.t];
  if (!pages.has(s.url) || !pages.has(t.url)) continue;
  planned++;
  const main = pages.get(s.url).root.querySelector("main");
  const ok = main && main.querySelectorAll("a").some((a) => (a.getAttribute("href") || "").split("#")[0] === t.url);
  if (ok) done++;
  else missingLinks.push(`${s.url} → ${t.url} («${l.a[0]}»، ${l.p})`);
}
for (const m of missingLinks) W("خريطة الروابط", `رابط مخطط غير منفذ: ${m}`);

// الوزن: HTML + CSS + JS + الخط العربي للصفحة الرئيسية (D18: ≤ 400KB)
const size = (f) => (fs.existsSync(f) ? fs.statSync(f).size : 0);
const home = pages.get("/");
if (home) {
  let total = Buffer.byteLength(home.html);
  for (const m of home.html.matchAll(/(?:href|src)="(\/assets\/(?:js|fonts)\/[^"?]+|\/style\.css)(?:\?[^"]*)?"/g)) total += size(path.join(DIST, m[1]));
  total += size(path.join(DIST, "assets/fonts/cairo-latin.woff2"));
  if (total > 400 * 1024) E("/", `وزن الصفحة الرئيسية ${(total / 1024).toFixed(0)}KB يتجاوز 400KB`);
  console.log(`وزن الصفحة الرئيسية (قبل الضغط): ${(total / 1024).toFixed(0)}KB من 400KB`);
}

/* ---------- النتيجة ---------- */
console.log(`فحص ${PROD ? "الإنتاج" : "التطوير"}: ${pages.size} صفحات | روابط الخريطة المنفذة: ${done}/${planned}`);
if (warns.length) console.log(`\nتنبيهات (${warns.length}):\n  ` + warns.join("\n  "));
if (errors.length) {
  console.error(`\n✗ أخطاء (${errors.length}):\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log("\n✓ لا أخطاء" + (warns.length ? " (راجع التنبيهات)" : ""));
