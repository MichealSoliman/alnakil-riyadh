// تنسيق HTML داخل <main>: كل عنصر كتلي في سطره بإزاحة واضحة، والنص والعناصر السطرية كما هي.
// لا يغيّر شكل الصفحة: يضيف المسافات بين العناصر الكتلية فقط، حيث يتجاهلها المتصفح. يستدعيه build.js.
"use strict";
const BLOCK = new Set("main section article aside nav header footer div ul ol li dl dt dd p h1 h2 h3 h4 h5 h6 table thead tbody tr th td figure figcaption blockquote details summary form fieldset legend".split(" "));
const RAW = new Set(["pre", "textarea", "script", "style"]);

const tag = (n) => (n.rawTagName || "").toLowerCase();
const isBlock = (n) => n.nodeType === 1 && BLOCK.has(tag(n));
const squash = (s) => s.replace(/\s+/g, " ");
const inline = (n) => (n.nodeType === 8 ? `<!--${n.rawText}-->` : n.nodeType === 1 ? (RAW.has(tag(n)) ? n.outerHTML : squash(n.outerHTML)) : squash(n.rawText));

/** أبناء العنصر كأسطر: العنصر الكتلي سطر مستقل، وما بينها يُجمع. العناصر السطرية المفصولة بمسافة تُكتب كل واحد في سطر */
function lines(node, depth) {
  const pad = "  ".repeat(depth);
  const out = [];
  let run = [];
  const flush = () => {
    const onlyElements = run.every((n) => n.nodeType !== 3 || !n.rawText.trim());
    const text = onlyElements
      ? run.map((n) => (n.nodeType === 3 ? "\n" : inline(n))).join("").split("\n").map((s) => s.trim()).filter(Boolean)
      : [run.map(inline).join("").trim()].filter(Boolean);
    for (const t of text) out.push(pad + t);
    run = [];
  };
  for (const c of node.childNodes) {
    if (isBlock(c)) { flush(); out.push(...block(c, depth)); }
    else if (c.nodeType === 8) { flush(); out.push(pad + inline(c)); }
    else run.push(c);
  }
  flush();
  return out;
}

function block(el, depth) {
  const pad = "  ".repeat(depth);
  const name = el.rawTagName;
  const open = `<${name}${el.rawAttrs ? " " + squash(el.rawAttrs).trim() : ""}>`;
  const simple = !el.childNodes.some((c) => isBlock(c) || c.nodeType === 8);
  const body = lines(el, simple ? 0 : depth + 1);
  if (simple && body.length <= 1) return [`${pad}${open}${body.join("")}</${name}>`];
  return [pad + open, ...(simple ? body.map((l) => "  ".repeat(depth + 1) + l) : body), `${pad}</${name}>`];
}

/** يعيد نص <main> منسقًا. قسم رئيسي ← سطر فارغ قبله ليسهل التنقل */
function formatMain(main) {
  return block(main, 0)
    .join("\n")
    .replace(/\n {2}<(section|article)\b/g, "\n\n  <$1");
}

module.exports = { formatMain };
