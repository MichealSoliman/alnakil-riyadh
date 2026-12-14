// Validates link_map.js and prints markdown sections for INTERNAL_LINKING_MAP.md
const { pages, header, footer, links } = require("./link_map.js");
const out = [];
const errs = [];
for (const l of links) {
  if (!pages[l.s]) errs.push("unknown source " + l.s);
  if (!pages[l.t]) errs.push("unknown target " + l.t);
  if (l.s === l.t) errs.push("self link " + l.s);
}
const seen = new Set();
for (const l of links) { const k = l.s + ">" + l.t; if (seen.has(k)) errs.push("duplicate " + k); seen.add(k); }

const parentOf = k => {
  const u = pages[k].url; if (u === "/") return null;
  const parts = u.split("/").filter(Boolean); parts.pop();
  const pu = "/" + (parts.length ? parts.join("/") + "/" : "");
  return Object.keys(pages).find(x => pages[x].url === pu) || "home";
};
const inbound = {}, outbound = {};
for (const k of Object.keys(pages)) { inbound[k] = 0; outbound[k] = 0; }
for (const l of links) { inbound[l.t]++; outbound[l.s]++; }

const st = { L: "🟢", C: "🟡", N: "🟣" };
out.push("| الصفحة | الحالة | روابط سياقية خارجة | روابط سياقية داخلة | في القائمة العلوية | في التذييل |");
out.push("|---|---|---|---|---|---|");
for (const [k, p] of Object.entries(pages)) {
  out.push(`| ${p.name} \`${p.url}\` | ${st[p.status]}${p.dep ? " " + p.dep : ""} | ${outbound[k]} | ${inbound[k]} | ${header.includes(k) ? "✓" : ""} | ${footer.includes(k) ? "✓" : ""} |`);
}
const orphans = Object.keys(pages).filter(k => k !== "home" && inbound[k] === 0 && !header.includes(k) && !footer.includes(k));
const weak = Object.keys(pages).filter(k => k !== "home" && inbound[k] < 2 && !header.includes(k) && !footer.includes(k));
const summary = [
  `- **إجمالي الروابط السياقية:** ${links.length}`,
  `- **الصفحات:** ${Object.keys(pages).length}`,
  `- **صفحات يتيمة (بلا أي رابط داخل):** ${orphans.length ? orphans.map(k => pages[k].name).join("، ") : "لا يوجد ✅"}`,
  `- **صفحات خارج القوائم بأقل من رابطين سياقيين:** ${weak.length ? weak.map(k => pages[k].name).join("، ") : "لا يوجد ✅"}`,
  `- **أخطاء في الخريطة:** ${errs.length ? errs.join("; ") : "لا يوجد ✅"}`,
];

const detail = [];
for (const [k, p] of Object.entries(pages)) {
  const ls = links.filter(l => l.s === k);
  if (!ls.length) continue;
  detail.push(`#### ${p.name} \`${p.url}\``);
  const par = parentOf(k);
  if (par) detail.push(`Breadcrumb ← ${pages[par].name}`);
  detail.push("");
  detail.push("| ← الوجهة | نص الرابط (Anchor) | الموضع | السبب |");
  detail.push("|---|---|---|---|");
  for (const l of ls) detail.push(`| ${pages[l.t].name} | ${l.a.join(" / ")} | ${l.p} | ${l.r || "—"} |`);
  detail.push("");
}
console.log("<!--SUMMARY-->\n" + summary.join("\n") + "\n<!--TABLE-->\n" + out.join("\n") + "\n<!--DETAIL-->\n" + detail.join("\n"));
if (errs.length) process.exitCode = 1;
