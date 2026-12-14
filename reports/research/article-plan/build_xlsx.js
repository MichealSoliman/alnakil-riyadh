// Usage: node build_xlsx.js <path-to-exceljs-node_modules-parent> <output.xlsx>
const path = require("path");
const ExcelJS = require(path.join(process.argv[2], "node_modules", "exceljs"));
const articles = require("./articles.js");
const OUT = process.argv[3];

(async () => {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Alnakil SEO project";
  wb.created = new Date("2026-12-13");

  const head = { font: { bold: true, color: { argb: "FFFFFFFF" } }, fill: { type: "pattern", pattern: "solid", fgColor: { argb: "FF102D31" } }, alignment: { vertical: "middle", horizontal: "center", wrapText: true } };
  const wrap = { alignment: { vertical: "top", wrapText: true } };

  // Sheet 1: articles
  const ws = wb.addWorksheet("خطة المقالات", { views: [{ rightToLeft: true, state: "frozen", ySplit: 1, xSplit: 2 }] });
  ws.columns = [
    { header: "#", key: "id", width: 5 },
    { header: "H1 (عنوان المقال)", key: "h1", width: 44 },
    { header: "الدفعة", key: "batch", width: 8 },
    { header: "الأولوية", key: "priority", width: 8 },
    { header: "الرابط (URL)", key: "url", width: 34 },
    { header: "Title", key: "title", width: 44 },
    { header: "الكلمة المستهدفة", key: "kw", width: 24 },
    { header: "كلمات ثانوية", key: "secondary", width: 36 },
    { header: "نية البحث", key: "intent", width: 16 },
    { header: "ظهرت في اقتراحات Google", key: "signal", width: 12 },
    { header: "حجم البحث", key: "volume", width: 10 },
    { header: "الصفحة التي يدعمها", key: "supports", width: 30 },
    { header: "العناوين الفرعية H2", key: "h2", width: 60 },
    { header: "الروابط الداخلية المطلوبة", key: "links", width: 50 },
    { header: "CTA", key: "cta", width: 36 },
    { header: "مطلوب من الشركة", key: "owner", width: 36 },
    { header: "Schema", key: "schema", width: 22 },
    { header: "الحالة", key: "status", width: 12 },
    { header: "ملاحظات", key: "notes", width: 40 },
  ];
  for (const a of articles) {
    ws.addRow({
      ...a,
      url: "/blog/" + a.slug + "/",
      volume: "غير متوفر",
      h2: a.h2.split(" | ").map((x, i) => (i + 1) + ". " + x).join("\n"),
      links: a.links.split(" ؛ ").join("\n"),
      cta: a.cta || "CTA ناعم مرتبط بالموضوع ← صفحة الخدمة المدعومة",
      owner: a.owner || "—",
      schema: "BlogPosting + BreadcrumbList",
      status: a.notes.includes("مشروط") ? "مشروط" : "مخطط",
    });
  }
  ws.getRow(1).eachCell(c => Object.assign(c, head));
  ws.getRow(1).height = 32;
  ws.eachRow((row, n) => {
    if (n === 1) return;
    row.eachCell(c => { c.alignment = wrap.alignment; });
    const b = row.getCell("batch").value;
    const color = b === 1 ? "FFE6F2EF" : b === 2 ? "FFF3F6F6" : "FFFFFFFF";
    row.eachCell(c => { c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: color } }; });
  });
  ws.autoFilter = { from: "A1", to: "S1" };

  // Sheet 2: coverage per service page
  const ws2 = wb.addWorksheet("تغطية الصفحات", { views: [{ rightToLeft: true, state: "frozen", ySplit: 1 }] });
  ws2.columns = [
    { header: "الصفحة الخدمية", key: "page", width: 36 },
    { header: "عدد المقالات الداعمة", key: "n", width: 12 },
    { header: "المقالات", key: "list", width: 80 },
  ];
  const by = {};
  for (const a of articles) (by[a.supports] ||= []).push(a.id + ". " + a.h1);
  for (const [page, list] of Object.entries(by)) ws2.addRow({ page, n: list.length, list: list.join("\n") });
  ws2.getRow(1).eachCell(c => Object.assign(c, head));
  ws2.eachRow((r, n) => { if (n > 1) r.eachCell(c => { c.alignment = wrap.alignment; }); });

  // Sheet 3: legend
  const ws3 = wb.addWorksheet("دليل الأعمدة", { views: [{ rightToLeft: true }] });
  ws3.columns = [{ header: "العمود", key: "k", width: 26 }, { header: "الشرح", key: "v", width: 90 }];
  [
    ["الدفعة", "1 = مع الإطلاق | 2 = الأيام 31–60 | 3 = الأيام 61–90"],
    ["الأولوية", "P1 أعلى أولوية ... P3 أقل"],
    ["ظهرت في اقتراحات Google", "هل ظهرت صيغة الكلمة في اقتراحات Google التلقائية (السعودية، العربية) بتاريخ 13 ديسمبر 2026. 'لا' لا تعني انعدام البحث"],
    ["حجم البحث", "غير متوفر: لا توجد أداة موثوقة. لن تُخترع أرقام. تُضاف من Keyword Planner أو Search Console لاحقًا"],
    ["مطلوب من الشركة", "المعلومات الحقيقية التي يجب أن يقدمها صاحب الشركة قبل الكتابة (مصدر المحتوى الفريد)"],
    ["الحالة", "مخطط | مشروط (يعتمد على وجود الخدمة فعليًا) | مسودة | قيد المراجعة | منشور"],
    ["المصدر", "research/article-plan/articles.js (عدّل هناك ثم أعد التوليد)"],
  ].forEach(([k, v]) => ws3.addRow({ k, v }));
  ws3.getRow(1).eachCell(c => Object.assign(c, head));
  ws3.eachRow((r, n) => { if (n > 1) r.eachCell(c => { c.alignment = wrap.alignment; }); });

  await wb.xlsx.writeFile(OUT);
  console.log("written", OUT, "articles:", articles.length, "batches:", [1, 2, 3].map(b => articles.filter(a => a.batch === b).length).join("/"));
})();
