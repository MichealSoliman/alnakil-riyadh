#!/usr/bin/env node
// خادم معاينة محلي لجذر الموقع يحاكي سلوك .htaccess: شرطة أخيرة 301، و404 حقيقي، وحجب ملفات التطوير. للتطوير فقط.
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

const DIST = path.resolve(__dirname, "..");
const BLOCKED = /^\/(node_modules|scripts|reports|dist|\.cache|\.vscode)(\/|$)|^\/(package(-lock)?\.json|tailwind\.config\.js|navbar\.html|footer\.html|vercel\.json|\.htaccess|\.gitignore|assets\/css\/tailwind\.css)$|\.md$/;
const PORT = Number(process.env.PORT || 8080);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".webp": "image/webp", ".avif": "image/avif", ".jpg": "image/jpeg" };

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  let file = path.join(DIST, url);
  if (!file.startsWith(DIST)) { res.writeHead(400); return res.end(); }
  if (BLOCKED.test(url)) file = path.join(DIST, "__blocked__");
  if (/\/index\.html$/.test(url)) { res.writeHead(301, { Location: url.replace(/index\.html$/, "") }); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith("/")) { res.writeHead(301, { Location: url + "/" }); return res.end(); }
    file = path.join(file, "index.html");
  }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404, { "Content-Type": types[".html"] });
    return fs.createReadStream(path.join(DIST, "404.html")).pipe(res);
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`المعاينة: http://localhost:${PORT}/`));
