// أدوات مشتركة بين البناء والقطع (partials). بلا أي اعتماديات خارجية.
"use strict";

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * بيان ناقص من العميل.
 * - التطوير: علامة صفراء ظاهرة [Qx: الوصف]
 * - الإنتاج: يُسجل خطأ ويتوقف البناء (لا روابط أو نصوص مؤقتة في الموقع النهائي)
 */
function missing(ctx, q, label, kind = "inline") {
  ctx.missing.add(`${q}: ${label}`);
  if (ctx.prod) ctx.errors.push(`[${ctx.page ? ctx.page.path : "global"}] بيان ناقص ${q}: ${label}`);
  return kind === "block"
    ? `<span class="todo-block" data-todo="${esc(q)}">[${esc(q)}] ${esc(label)}</span>`
    : `<span class="todo" data-todo="${esc(q)}">[${esc(q)}: ${esc(label)}]</span>`;
}

/** قيمة نصية من site.json أو علامة نقص */
function siteVal(ctx, key, q, label) {
  const v = ctx.site[key];
  return v === null || v === undefined || v === "" ? missing(ctx, q, label) : esc(v);
}

/** روابط الاتصال. عند غياب الرقم: رابط #todo في التطوير فقط (يفشل فحص الإنتاج) */
function telHref(ctx) {
  if (ctx.site.phone) return "tel:" + ctx.site.phone.replace(/\s+/g, "");
  missing(ctx, "Q2", "رقم الهاتف");
  return "#todo-Q2";
}
function waHref(ctx, message) {
  const msg = message || (ctx.page && ctx.page.waMessage) || ctx.site.defaultWaMessage;
  if (ctx.site.whatsapp) return `https://wa.me/${ctx.site.whatsapp}?text=${encodeURIComponent(msg)}`;
  missing(ctx, "Q2", "رقم واتساب");
  return "#todo-Q2";
}

/** رابط مطلق للـ canonical والـ Schema والـ Sitemap */
function abs(ctx, path) {
  if (ctx.site.domain) return ctx.site.domain.replace(/\/$/, "") + path;
  missing(ctx, "Q1", "النطاق (Domain)");
  return "https://domain.invalid" + path;
}

module.exports = { esc, missing, siteVal, telHref, waHref, abs };
