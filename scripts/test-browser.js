#!/usr/bin/env node
// اختبار الموقع في متصفح حقيقي (Edge أو Chrome) بلا اعتماديات إضافية:  npm test   (يحتاج Node 22 أو أحدث)
// كل الصفحات على 4 مقاسات: أخطاء JavaScript، وملفات ناقصة، وتمرير أفقي، وأزرار التواصل، والقائمة. ثم قائمة الموبايل والنموذج.
// لا يرسل أي رسالة: فتح واتساب مستبدل بدالة وهمية أثناء اختبار النموذج.
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const site = require("./site.json");
const PORT = 8099, CDP = 9339;
const BASE = `http://localhost:${PORT}`;
const WIDTHS = [360, 768, 1024, 1440];
const NAV = ["/", "/prices/", "/blog/", "/about/", "/contact/"];
const pages = require("./pages.json").pages.map((p) => p.path).filter((p) => fs.existsSync(path.join(ROOT, p, p.endsWith("/") ? "index.html" : "")));

const BROWSERS = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function retry(fn, what) {
  for (let i = 0; i < 60; i++) { try { return await fn(); } catch { await wait(250); } }
  throw new Error(`تعذر تشغيل ${what}`);
}

async function main() {
  const exe = BROWSERS.find((b) => b && fs.existsSync(b));
  if (!exe) throw new Error("لم يُعثر على Edge أو Chrome. حدد المسار في BROWSER_PATH");
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "alnakil-test-"));
  const server = spawn(process.execPath, [path.join(__dirname, "serve.js")], { env: { ...process.env, PORT }, stdio: "ignore" });
  const browser = spawn(exe, ["--headless=new", `--remote-debugging-port=${CDP}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
  let failed = 0;
  const fail = (m) => { failed++; console.error("✗ " + m); };
  try {
    await retry(async () => { if (!(await fetch(BASE + "/")).ok) throw 0; }, "خادم المعاينة");
    const target = await retry(async () => { const t = (await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json()).find((x) => x.type === "page"); if (!t) throw 0; return t; }, "المتصفح");
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });

    let seq = 0, issues = [];
    const pending = new Map();
    const listeners = new Set();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id) { pending.get(m.id)(m.result || {}); pending.delete(m.id); return; }
      if (m.method === "Runtime.exceptionThrown") issues.push("خطأ JavaScript: " + m.params.exceptionDetails.text);
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") issues.push("console.error");
      if (m.method === "Log.entryAdded" && m.params.entry.level === "error") issues.push(m.params.entry.text.slice(0, 150));
      if (m.method === "Network.responseReceived" && m.params.response.status >= 400) issues.push(`HTTP ${m.params.response.status} ${m.params.response.url}`);
      for (const l of listeners) l(m.method);
    };
    const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
    const run = async (fn, ...args) => {
      const r = await send("Runtime.evaluate", { expression: `(${fn})(...${JSON.stringify(args)})`, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    const open = async (url, width) => {
      await send("Emulation.setDeviceMetricsOverride", { width, height: width < 800 ? 844 : 900, deviceScaleFactor: 1, mobile: width < 1000 });
      const loaded = new Promise((r) => { const l = (m) => { if (m === "Page.loadEventFired") { listeners.delete(l); r(); } }; listeners.add(l); });
      await send("Page.navigate", { url: BASE + url });
      const done = await Promise.race([loaded.then(() => true), wait(10000).then(() => false)]);
      if (!done) issues.push("لم يكتمل تحميل الصفحة");
      await wait(100);
    };
    for (const d of ["Page", "Runtime", "Log", "Network"]) await send(d + ".enable");

    for (const width of WIDTHS) for (const url of pages) {
      issues = [];
      await open(url, width);
      issues.push(...(await run((tel, wa, nav) => {
        const out = [], root = document.documentElement;
        const visible = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
        if (root.scrollWidth > root.clientWidth) out.push(`تمرير أفقي: ${root.scrollWidth} > ${root.clientWidth}`);
        if ([...document.querySelectorAll(".float-cta a")].filter(visible).length !== 2) out.push("أزرار التواصل العائمة غير ظاهرة");
        for (const a of document.querySelectorAll("[data-tel]")) if (a.getAttribute("href") !== "tel:" + tel) out.push("رقم هاتف غير صحيح");
        for (const a of document.querySelectorAll("a[data-wa]")) if (!a.href.startsWith(`https://wa.me/${wa}?text=`)) out.push("رابط واتساب غير صحيح");
        if (innerWidth >= 1280) { const links = [...document.querySelectorAll("header a")].filter(visible).map((a) => a.getAttribute("href")); for (const n of nav) if (!links.includes(n)) out.push("ناقص من القائمة: " + n); }
        return out;
      }, site.phone, site.whatsapp, NAV)));
      for (const i of new Set(issues)) fail(`${width}px ${url}: ${i}`);
    }

    await open("/", 360);
    const menu = await run(async () => {
      const m = document.querySelector("details.mobile-nav");
      m.querySelector("summary").click();
      await new Promise((r) => setTimeout(r, 100));
      const opened = m.open, links = [...m.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      return { opened, links, closed: !m.open };
    });
    if (!menu.opened || !menu.closed) fail("قائمة الموبايل لا تفتح أو لا تغلق بزر Escape");
    for (const n of NAV) if (!menu.links.includes(n)) fail("ناقص من قائمة الموبايل: " + n);

    for (const url of ["/", "/contact/"]) {
      await open(url, 360);
      const msg = await run(() => {
        let sent = "";
        window.open = (u) => { sent = u; return {}; };
        const f = document.querySelector("form[data-quote]");
        f.elements.from.value = "النرجس";
        f.elements.to.value = "الملقا";
        f.requestSubmit();
        return decodeURIComponent(sent);
      });
      if (!msg.startsWith(`https://wa.me/${site.whatsapp}?text=`) || !msg.includes("من حي: النرجس") || !msg.includes("إلى حي: الملقا")) fail(`${url}: رسالة النموذج غير صحيحة`);
    }
    ws.close();
  } finally {
    server.kill();
    browser.kill();
    await wait(800);
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { /* ملف مؤقت ما زال مستخدمًا */ }
  }
  console.log(`${pages.length} صفحة × ${WIDTHS.length} مقاسات + القائمة + النموذج`);
  console.log(failed ? `✗ ${failed} مشكلة` : "✓ كل الاختبارات نجحت");
  process.exit(failed ? 1 : 0);
}
main().catch((e) => { console.error("✗ " + e.message); process.exit(1); });
