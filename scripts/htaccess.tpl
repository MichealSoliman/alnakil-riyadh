# مولَّد بواسطة scripts/build.js من scripts/htaccess.tpl. التحويلات اليدوية تُكتب فقط بين علامتي redirects (يحتفظ بها البناء)
Options -Indexes -MultiViews
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
RewriteEngine On

# 1) HTTPS + بلا www في تحويل واحد 301 (D32)
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://{{HOST}}%{REQUEST_URI} [L,R=301,NE]

# 2) ملفات التطوير ليست جزءًا من الموقع: 404 للزوار وGoogle
RewriteRule ^(node_modules|scripts|reports|dist|\.cache|\.vscode)(/|$) - [R=404,L]
RewriteRule ^(package(-lock)?\.json|tailwind\.config\.js|navbar\.html|footer\.html|vercel\.json|\.gitignore|\.gitattributes|assets/css/tailwind\.css)$ - [R=404,L]
RewriteRule \.md$ - [R=404,L]

# 3) صفحات موجودة لم تُعتمد للنشر بعد (مسودات)
{{HIDDEN}}

# 4) /xxx/index.html → /xxx/  و /index.html → /
RewriteCond %{THE_REQUEST} \s/+(.*/)?index\.html[\s?] [NC]
RewriteRule ^(.*/)?index\.html$ /$1 [L,R=301,NE]

# 5) إضافة الشرطة الأخيرة للمجلدات الموجودة فقط (/prices → /prices/)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^(.*[^/])$ /$1/ [L,R=301,NE]

# 6) تحويلات دائمة عند تغيير أي رابط بعد النشر (SITE_ARCHITECTURE §3)
# redirects:start
{{REDIRECTS}}
# redirects:end
</IfModule>

# الضغط
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript application/json application/ld+json image/svg+xml text/xml application/xml text/plain
</IfModule>

# التخزين المؤقت: style.css و main.js تحمل رقم إصدار (?v=) يتغير مع كل تعديل، فتُخزن سنة كاملة
<IfModule mod_headers.c>
<FilesMatch "\.(css|js|woff2)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\.(png|jpg|jpeg|webp|avif|svg|ico)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
<FilesMatch "\.(html|xml|txt)$">
Header set Cache-Control "public, max-age=0, must-revalidate"
</FilesMatch>

Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
Header always set Strict-Transport-Security "max-age=31536000" env=HTTPS
Header always set Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self' https://wa.me https://api.whatsapp.com; frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
</IfModule>

<IfModule mod_mime.c>
AddType font/woff2 .woff2
AddCharset utf-8 .html .css .js .xml .txt
</IfModule>
