# GOOGLE_SEO_GUIDELINES.md
# إرشادات Google الرسمية المعتمدة لمشروع موقع شركة الناقل

- **تاريخ الاطلاع على المصادر:** 13 ديسمبر 2026
- **منهجية الجمع:** قراءة مباشرة لصفحات Google Search Central وweb.dev الرسمية (وليس مقالات تسويقية).
- **ملاحظة عن التواريخ:** معظم صفحات Search Central لم يظهر فيها تاريخ "Last updated" في النص المستخرج. التاريخ الوحيد الظاهر: صفحة web.dev/articles/vitals (آخر تحديث 31 أكتوبر 2024). سجل تحديثات وثائق Google ("Latest documentation updates") كان آخر إدخال فيه بتاريخ 11 ديسمبر 2026، أي أن الوثائق حديثة وسارية.

## مفتاح التصنيف المستخدم في هذا الملف

| الرمز | المعنى |
|---|---|
| 🔴 **إلزامي** | متطلب فعلي من Google (شرط أهلية للفهرسة، أو سياسة Spam مخالفتها تعرّض الموقع للعقوبة). |
| 🟡 **موصى به** | أفضل ممارسة تذكرها Google رسميًا، لكنها ليست شرطًا. |
| ⚪ **لا يؤثر / خرافة** | عنصر تقول Google صراحة إنه لا يؤثر في الترتيب أو لا تستخدمه. |
| 🔵 **قرار المشروع** | قرار اتخذناه لموقع الناقل بناءً على الإرشادات. |

---

## 1. المتطلبات التقنية الأساسية (Search Essentials)

المصدر: https://developers.google.com/search/docs/essentials/technical و https://developers.google.com/search/docs/essentials

🔴 حتى تكون الصفحة مؤهلة للفهرسة يجب أن تستوفي ثلاثة شروط فقط:
1. **عدم حجب Googlebot**: الصفحات خلف تسجيل الدخول لا يتم زحفها، والمحجوبة بـ robots.txt غالبًا لن تظهر.
2. **الصفحة تعمل**: Google تفهرس فقط الصفحات التي تُرجع **HTTP 200**. صفحات أخطاء 4xx و5xx لا تُفهرس.
3. **محتوى قابل للفهرسة**: نص بصيغة مدعومة، ولا يخالف سياسات Spam.

- استيفاء الشروط **لا يضمن** الفهرسة أو الترتيب.
- الظهور في نتائج البحث مجاني. لا توجد طريقة مدفوعة للترتيب العضوي.

🟡 أفضل الممارسات الرئيسية في Search Essentials:
- محتوى مفيد وموثوق موجه للناس أولًا.
- استخدام الكلمات التي يبحث بها الناس في أماكن بارزة: **Title، العنوان الرئيسي H1، Alt للصور، نص الروابط**.
- روابط قابلة للزحف.
- الترويج للموقع في المجتمعات ذات الصلة.

---

## 2. دليل SEO للمبتدئين (SEO Starter Guide)

المصدر: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

### 🟡 ما توصي به Google
| العنصر | التوصية الرسمية |
|---|---|
| **الاكتشاف** | Google تكتشف معظم الصفحات عبر **الروابط**. الـ Sitemap موصى به لكنه "ليس مطلوبًا". |
| **العرض (Rendering)** | يجب أن ترى Google الصفحة كما يراها المستخدم. حجب CSS أو JS قد يمنع فهم الصفحة. |
| **Title** | فريد لكل صفحة، واضح، موجز، ويصف الصفحة بدقة. |
| **Meta Description** | قصيرة، فريدة لكل صفحة، تلخص أهم النقاط (عادة جملة أو جملتان). |
| **URL** | كلمات وصفية مفيدة للمستخدم، وليس معرّفات عشوائية. |
| **العناوين** | تنظيم المحتوى وتقسيم النصوص الطويلة إلى أقسام. |
| **الصور** | صور واضحة قرب النص المرتبط بها + Alt وصفي. |
| **Anchor Text** | نص الرابط يجب أن يخبر المستخدم وGoogle بمحتوى الصفحة الهدف. |
| **الروابط الخارجية غير الموثوقة** | تُعلَّم بـ `nofollow`. |
| **المحتوى المكرر** | ليس مخالفة Spam، لكنه يهدر موارد الزحف. الحل المفضل: Redirect، وإلا `rel="canonical"`. |
| **الإعلانات والنوافذ المنبثقة** | تجنب ما يشتت المستخدم أو يصعّب استخدام الموقع. |
| **التوقيت** | التغييرات قد تستغرق من ساعات إلى شهور حتى تظهر آثارها. انتظر عدة أسابيع قبل الحكم. |

### ⚪ ما تقول Google صراحة إنه لا يستحق التركيز
- **Meta Keywords**: Google لا تستخدمها إطلاقًا.
- **الكلمة المفتاحية في اسم النطاق أو مسار URL**: تأثير شبه معدوم (إلا في عرض Breadcrumbs).
- **طول المحتوى**: لا يوجد عدد كلمات سحري. الطول بحد ذاته لا يؤثر في الترتيب.
- **عدد العناوين وترتيبها**: لا يهم استخدامها بغير ترتيب، ولا يوجد عدد مثالي.
- **E-E-A-T كعامل ترتيب**: إجابة Google الحرفية: "No, it's not."
- **Subdomains مقابل Subdirectories**: قرار تجاري وليس قرار SEO.
- **عقوبة المحتوى المكرر**: لا توجد عقوبة. أما **نسخ محتوى الآخرين** فهو Spam.
- **PageRank**: إشارة واحدة ضمن إشارات كثيرة.

🔵 **قرار المشروع:** لن نضع Meta Keywords، ولن نحدد طولًا ثابتًا للصفحات. سنحدد العمق حسب نية البحث، كما يطلب ملف المشروع.

---

## 3. سياسات Spam (الأهم لمشروعنا)

المصدر: https://developers.google.com/search/docs/essentials/spam-policies

🔴 مخالفة أي سياسة قد تؤدي إلى انخفاض الترتيب أو الحذف من النتائج، عبر الأنظمة الآلية أو إجراء يدوي (Manual Action).

### السياسات ذات الخطورة المباشرة على موقع نقل عفش محلي

#### 3.1 Doorway Abuse (صفحات المداخل). ⚠️ الخطر الأكبر على صفحات الأحياء والمدن
تعريف Google: صفحات تُبنى لتتصدر استعلامات متشابهة وتوجّه المستخدم إلى صفحات وسيطة أقل فائدة من الوجهة النهائية.

أمثلة Google الحرفية:
- "multiple domain names or pages **targeted at specific regions or cities** that funnel users to one page".
- صفحات متشابهة جوهريًا أقرب إلى نتائج بحث منها إلى تسلسل هرمي واضح قابل للتصفح.
- عدة مواقع بنطاقات متقاربة لاستهداف نفس الاستعلام.

🔵 **قرار المشروع:**
- **لن ننشئ صفحة حي إلا إذا كان لدينا محتوى فريد حقيقي عنه**، مثل طبيعة المباني (فلل أو أبراج أو شقق)، وتحديات الوصول، والأحياء المجاورة، وأي ملاحظات تشغيلية حقيقية من الشركة.
- كل صفحة حي أو مدينة يجب أن تكون **مفيدة بذاتها**، وليست قالبًا يتغير فيه اسم الحي فقط.
- النشر سيكون تدريجيًا (المرحلة 31–60 يومًا في الخطة)، ويبدأ بعدد محدود عالي الجودة.

#### 3.2 Keyword Stuffing (حشو الكلمات)
أمثلة Google الحرفية:
- "**Blocks of text that list cities and regions** that a web page is trying to rank for".
- قوائم أرقام هواتف بدون قيمة مضافة.
- تكرار العبارات بشكل غير طبيعي.

🔵 **قرار المشروع:** يُمنع وضع فقرات أو تذييلات تحتوي قوائم طويلة بأسماء الأحياء والمدن لأغراض SEO. قسم "مناطق الخدمة" سيكون عبارة عن روابط منظمة لصفحات حقيقية موجودة فقط، بعدد معقول.

#### 3.3 Scaled Content Abuse (المحتوى المُنتج بكثافة)
توليد صفحات كثيرة بهدف التلاعب بالترتيب دون فائدة للمستخدم، **بغض النظر عن طريقة الإنتاج** (ذكاء اصطناعي، أو قوالب، أو إعادة صياغة).
- أمثلة: توليد صفحات كثيرة بالذكاء الاصطناعي دون قيمة مضافة، أو إعادة صياغة محتوى الآخرين بالمرادفات أو الترجمة، أو صفحات لا معنى لها للقارئ لكنها تحتوي كلمات البحث.

#### 3.4 Scraping (النسخ)
نسخ محتوى الآخرين، حتى مع ذكر المصدر، أو تعديله تعديلًا طفيفًا بالمرادفات.
🔵 **قرار المشروع:** تحليل المنافسين للتعلم فقط. لا نقل لأي نص أو صورة منهم.

#### 3.5 Hidden Text and Links (النص والروابط المخفية)
- ممنوع: نص بلون الخلفية، أو نص خلف صورة، أو نص خارج الشاشة بـ CSS، أو حجم خط أو شفافية تساوي 0، أو رابط على حرف واحد.
- ✅ **مسموح صراحة:** الأكورديون والتبويبات (Tabs) والسلايدر والـ Tooltips والنصوص المخصصة لقارئات الشاشة.

🔵 **قرار المشروع:** يمكن استخدام أكورديون في قسم الأسئلة الشائعة بأمان، بشرط وجود المحتوى في HTML من البداية.

#### 3.6 Link Spam (الروابط المصطنعة)
ممنوع: شراء أو بيع الروابط، أو تبادل الروابط المفرط، أو أدلة المواقع منخفضة الجودة، أو روابط ذات Anchor مُحسّن في التذييل أو القوالب عبر مواقع أخرى، أو المقالات الإعلانية بروابط تمرر قيمة.
- الروابط المدفوعة مسموحة إذا عُلّمت بـ `rel="sponsored"` أو `rel="nofollow"`.

#### 3.7 Cloaking وSneaky Redirects
عرض محتوى مختلف لـ Googlebot عن المستخدم، أو تحويل مستخدمي الموبايل إلى محتوى مختلف. ممنوع.

#### 3.8 Scam and Fraud / انتحال الصفة
انتحال صفة نشاط تجاري، أو بيانات تواصل مزيفة. 🔵 لهذا **لن نضع أي عنوان أو رقم أو سجل تجاري غير حقيقي**.

#### 3.9 Site Reputation Abuse وExpired Domain Abuse
نشر محتوى طرف ثالث للاستفادة من سمعة الموقع، أو شراء نطاق منتهٍ لإعادة استخدامه. (غير مطبق علينا حاليًا، لكن يجب تجنب شراء نطاق قديم لغرض SEO.)

#### 3.10 Policy Circumvention
محاولة الالتفاف على السياسات عبر نطاقات فرعية أو مواقع جديدة تؤدي إلى إجراءات أوسع.

---

## 4. المحتوى المفيد الموجه للناس (Helpful Content)

المصدر: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

### 4.1 أسئلة التقييم الذاتي (سنطبقها على كل صفحة قبل النشر)
**جودة المحتوى:**
- هل يقدم معلومات أو تحليلًا أصليًا؟
- هل يغطي الموضوع بشكل جوهري وكامل؟
- هل يقدم ما هو أبعد من البديهي؟
- هل العنوان يصف المحتوى بدقة **بدون مبالغة أو إثارة**؟
- هل هي صفحة قد يحفظها القارئ أو يرسلها لغيره؟
- هل تقدم قيمة أكبر من النتائج الأخرى؟
- هل هي خالية من الأخطاء الإملائية والأسلوبية؟

**الخبرة والثقة:**
- هل يوجد مصدر واضح، ومعلومات عن الكاتب أو الشركة (صفحة "من نحن")؟
- هل المحتوى مكتوب أو مراجَع من شخص خبير بالمجال؟
- هل يحتوي أخطاء معلوماتية يسهل اكتشافها؟

### 4.2 علامات المحتوى الموجه لمحركات البحث (علامات خطر يجب تجنبها)
- محتوى هدفه الأساسي جلب زيارات من محركات البحث.
- إنتاج كم كبير من المحتوى في مواضيع متعددة على أمل أن ينجح بعضه.
- أتمتة مكثفة لإنتاج المحتوى.
- تلخيص الآخرين دون إضافة قيمة.
- الكتابة لعدد كلمات معين. رد Google: **"(No, we don't.)"** أي لا يوجد عدد كلمات مفضل.
- **تغيير تاريخ الصفحة لإيهام الحداثة** دون تغيير جوهري في المحتوى.
- إضافة أو حذف محتوى فقط ليبدو "حديثًا". رد Google: **"(No, it won't)"** أي أن ذلك لن يساعد في الترتيب.
- ترك القارئ بحاجة للبحث مجددًا عن معلومات أفضل.

### 4.3 E-E-A-T (الخبرة، التخصص، السلطة، الثقة)
- **الثقة (Trust) هي العنصر الأهم.**
- E-E-A-T ليس عامل ترتيب محددًا، لكن Google تستخدم مزيجًا من العوامل التي تعكسه.
- 🔵 **تطبيق المشروع:** صفحة "من نحن" ببيانات حقيقية، وصور حقيقية للفريق والمعدات، وشرح واضح لطريقة العمل، وعدم المبالغة في الادعاءات ("الأفضل" و"الأرخص" تُستخدم فقط كاستهداف لنية البحث، مع محتوى يشرح **كيف يختار العميل**، لا كادعاء غير مثبت).

### 4.4 إطار Who, How, Why
- **Who (من كتب؟):** يجب أن يكون واضحًا. ممنوع اختلاق ملفات كتّاب أو صور مولّدة أو مؤهلات وهمية.
- **How (كيف أُنتج؟):** يُفضل توضيح طريقة الإنتاج، وتوضيح استخدام الأتمتة أو الذكاء الاصطناعي حيث يتوقع القارئ ذلك.
- **Why (لماذا أُنتج؟):** "السؤال الأهم". المحتوى يجب أن يكون لمساعدة الزائر، لا لجلب زيارات محركات البحث.

---

## 5. المحتوى المُنشأ بالذكاء الاصطناعي

المصدر: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content

- 🟡 استخدام الذكاء الاصطناعي **غير ممنوع**، ويمكن استخدامه في البحث والهيكلة.
- 🔴 توليد صفحات كثيرة دون قيمة مضافة = **Scaled Content Abuse**.
- 🔴 **المراجعة البشرية والتحقق من الحقائق قبل النشر "أمر حاسم"**، لأن النماذج قد تخطئ (Hallucinations).
- ينطبق ذلك أيضًا على: Title وMeta Description والبيانات المنظمة ونص Alt.

🔵 **قرار المشروع:** كل محتوى أكتبه سيكون مسودة **يجب أن يراجعها صاحب الشركة** ويضيف إليها خبرته التشغيلية الحقيقية (طريقة العمل، والمعدات، ومدة التنفيذ الفعلية، وعوامل التسعير الحقيقية)، خاصة صفحات الأسعار والأحياء.

---

## 6. الزحف والفهرسة (Crawling & Indexing)

### 6.1 الروابط القابلة للزحف
المصدر: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- 🔴 Google تزحف بشكل موثوق فقط على `<a href="...">`.
- ❌ غير موصى به: `<span href>`، أو `<a onclick="goto()">`، أو `href="javascript:..."`.
- 🟡 كل صفحة مهمة يجب أن يرتبط بها رابط من صفحة أخرى على الأقل (**لا صفحات يتيمة**).
- 🟡 تجنب الروابط الفارغة من النص. في روابط الصور، الـ Alt يعمل كنص للرابط.

### 6.2 Canonical وتوحيد الروابط المكررة
المصدر: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

| الطريقة | قوة الإشارة |
|---|---|
| Redirect 301 | إشارة قوية |
| `rel="canonical"` | إشارة قوية |
| الإدراج في Sitemap | إشارة ضعيفة |

- 🟡 ضع `rel="canonical"` **ذاتي المرجع** في كل صفحة.
- 🔴 داخل `<head>` فقط، وبرابط **مطلق** (absolute URL).
- ❌ لا تستخدم robots.txt أو noindex لاختيار النسخة الأساسية.
- ❌ لا تعطِ إشارات canonical متضاربة بين الطرق المختلفة.
- 🟡 الروابط الداخلية يجب أن تشير دائمًا إلى النسخة الأساسية (نفس البروتوكول والنطاق والشرطة المائلة الأخيرة).
- Google تفضّل HTTPS على HTTP ما لم تكن هناك مشاكل في الشهادة أو محتوى مختلط.

🔵 **قرار المشروع:** HTTPS + نطاق واحد (www أو بدونه، ويُحدد عند معرفة النطاق) + **شرطة مائلة أخيرة** لكل الصفحات (`/services/packing/`)، مع Redirect 301 من جميع البدائل عبر `.htaccess`.

### 6.3 Sitemap
المصدر: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- 🔴 الحد: 50,000 رابط أو 50MB غير مضغوط لكل ملف.
- 🔴 ترميز UTF-8، وروابط مطلقة كاملة، وروابط **Canonical فقط**.
- ⚪ Google **تتجاهل** `<priority>` و`<changefreq>`.
- 🟡 `<lastmod>` يُستخدم فقط إذا كان دقيقًا بشكل ثابت وقابل للتحقق (صيغة W3C Datetime).
- 🟡 الإرسال عبر Search Console أو سطر `Sitemap:` في robots.txt. الإرسال تلميح وليس ضمانًا.

🔵 **قرار المشروع:** لن نضع priority ولا changefreq. سنضع lastmod فقط بتاريخ التعديل الفعلي.

### 6.4 robots.txt
المصدر: https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt
- 🔴 ملف واحد في جذر النطاق، UTF-8، والمسارات حساسة لحالة الأحرف.
- 🔴 **robots.txt لا يمنع الفهرسة**. الرابط المحجوب قد يظهر في النتائج بدون محتوى.
- 🔴 **صفحة عليها noindex يجب ألا تُحجب في robots.txt**، وإلا لن ترى Google علامة noindex.
- 🔴 لا تحجب ملفات CSS وJS والصور التي تحتاجها الصفحة للعرض.

### 6.5 Robots Meta Tag
المصدر: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- `<meta name="robots" content="noindex">` للصفحات التي لا نريد فهرستها.
- `X-Robots-Tag` في ترويسة HTTP للملفات غير HTML (PDF مثلًا).
- عند التعارض يُطبق الأكثر تقييدًا.
- `data-nosnippet` لاستبعاد نص معين من المقتطف.

🔵 **قرار المشروع:** صفحة 404 وصفحة "شكرًا" (إن وُجدت) = `noindex`. سياسة الخصوصية تبقى قابلة للفهرسة (صفحة ثقة).

### 6.6 بنية الروابط URL
المصدر: https://developers.google.com/search/docs/crawling-indexing/url-structure
- 🟡 كلمات وصفية، و**شرطات `-` وليس `_`**.
- 🟡 مسموح بكلمات بلغة الجمهور (العربية) أو **بالحروف اللاتينية (Transliteration)**.
- 🔴 الحروف غير ASCII (مثل العربية) يجب أن تُرمّز بـ Percent-encoding داخل `href`.
- 🔴 URLs حساسة لحالة الأحرف. `/Riyadh` ≠ `/riyadh`.
- ❌ لا تستخدم `#` لتغيير المحتوى.

🔵 **قرار المشروع (مقترح للاعتماد):** **روابط إنجليزية بحروف صغيرة وشرطات** (مثل `/services/furniture-packing/` و`/moving-within-riyadh/al-narjis/`).
**السبب:** Google تقبل الصيغتين، لكن الروابط العربية تظهر مُرمّزة وطويلة جدًا (`%D9%86...`) عند نسخها ومشاركتها في واتساب والرسائل، وهي أكثر عرضة لأخطاء الترميز في `.htaccess` والـ Sitemap. وتأثير الكلمة في الـ URL على الترتيب "شبه معدوم" حسب Google، فلا نخسر شيئًا.

### 6.7 التحويلات Redirects
المصدر: https://developers.google.com/search/docs/crawling-indexing/301-redirects
- 🟡 الدائم: **301/308 من الخادم (الأفضل)**. ثم meta refresh بزمن 0، ثم JavaScript كحل أخير.
- المؤقت: 302/303/307. يبقي الرابط القديم في النتائج.
- 🔵 سنستخدم 301 عبر `.htaccess` (Hostinger يدعم Apache).

### 6.8 اللغة العربية وRTL
المصدر: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- ⚪ Google تحدد لغة الصفحة من **المحتوى المرئي**، و**لا تستخدم** سمة `lang` أو الـ URL لذلك.
- 🟡 لغة واحدة لكل صفحة، دون ترجمات جنبًا إلى جنب.
- لا توجد إرشادات SEO خاصة بـ RTL في وثائق Google.

🔵 **قرار المشروع:** سنضع `<html lang="ar" dir="rtl">` لأسباب **إمكانية الوصول وقارئات الشاشة والمتصفحات** (معيار HTML)، وليس لأنه عامل SEO. ولا نحتاج hreflang لأن الموقع بلغة واحدة.

---

## 7. البيانات المنظمة (Structured Data)

### 7.1 القواعد العامة
المصادر: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data و https://developers.google.com/search/docs/appearance/structured-data/sd-policies

- 🟡 الصيغة الموصى بها: **JSON-LD**.
- 🔴 **وصف المحتوى المرئي فقط**: "don't add structured data about information that is not visible to the user".
- 🔴 لا محتوى مضلل، ولا تقييمات مزيفة، ولا انتحال صفة، والبيانات محدّثة.
- 🔴 تضمين جميع الخصائص المطلوبة للنوع.
- 🔴 لا تحجب صفحات البيانات المنظمة بـ robots.txt أو noindex.
- مخالفة إرشادات البيانات المنظمة قد تسبب Manual Action يُلغي أهلية النتائج المنسقة.
- البيانات المنظمة **لا تضمن** ظهور نتائج منسقة، و**ليست عامل ترتيب** مذكورًا.

### 7.2 حالة الأنواع المطلوبة في المشروع (محدّثة ديسمبر 2026)

| النوع | حالته في Google | الاستخدام في المشروع |
|---|---|---|
| **LocalBusiness** (أو نوع أدق) | مدعوم. **مطلوب: `name` + `address`**. موصى به: `telephone` (مع رمز الدولة)، `geo` (5 خانات عشرية على الأقل)، `openingHoursSpecification`، `priceRange` (أقل من 100 حرف)، `url` | 🔵 **معلّق على بيانات حقيقية من العميل.** بدون عنوان حقيقي لا يمكن استيفاء الشرط الإلزامي. ملاحظة: `areaServed` **غير موجود** في جدول خصائص Google (مسموح في schema.org لكن لن تستخدمه Google في النتائج المنسقة). |
| **Organization** | مدعوم. **لا خصائص إلزامية**. موصى به: `name`، `url`، `logo` (112×112 بكسل على الأقل)، `telephone`، `address`، `sameAs`، `legalName`، `taxID`/`vatID` | 🔵 في الصفحة الرئيسية وصفحة من نحن. |
| **WebSite** | مدعوم لـ **اسم الموقع في النتائج (Site Name)**: `name` + `url` مطلوبان، و`alternateName` اختياري | 🔵 في الصفحة الرئيسية فقط (`name`: "شركة الناقل"). |
| **BreadcrumbList** | مدعوم. عنصران على الأقل، ولكل عنصر `name` و`position` و`item` (عدا العنصر الأخير) | 🔵 في كل الصفحات الداخلية، ومطابق لمسار التنقل المرئي. |
| **Article / BlogPosting** | مدعوم. **لا خصائص إلزامية**. موصى به: `headline`، `image` (بأبعاد 16×9 و4×3 و1×1، ولا تقل عن 50 ألف بكسل)، `datePublished`، `dateModified` (ISO 8601)، `author` | 🔵 في مقالات المدونة. والكاتب يجب أن يكون حقيقيًا (شخص أو المؤسسة). |
| **Service** | ⚪ **لا توجد نتيجة منسقة له في Google**. مسموح في schema.org، لكن لا يظهر في معرض النتائج المنسقة | 🔵 اختياري للفهم الدلالي فقط، ولا نتوقع منه أي ظهور خاص. |
| **WebPage** | لا توجد نتيجة منسقة | 🔵 اختياري (يُستخدم كحاوية لـ breadcrumb وغيرها). |
| **FAQPage** | ❌ **أُوقفت**. حسب سجل تحديثات Google: أُضيف إشعار إيقاف بتاريخ 8 مايو 2026، ولم تعد تظهر في البحث بدءًا من 7 مايو 2026، **وحُذفت الوثائق في 15 يونيو 2026**. (وكانت قبل ذلك مقتصرة منذ 2023 على المواقع الحكومية والصحية الموثوقة.) | 🔵 **لن نعتمد على FAQPage للحصول على نتائج منسقة.** سنبقي الأسئلة الشائعة كمحتوى مرئي مفيد للمستخدم. |
| **HowTo** | غير موجود في معرض النتائج المنسقة الحالي | 🔵 لن نستخدمه. |
| **Review / AggregateRating** للشركة نفسها | 🔴 **ممنوع (Self-serving reviews)**. إذا كانت الشركة تتحكم بالتقييمات المنشورة عن نفسها على موقعها، فصفحاتها التي تستخدم LocalBusiness أو Organization غير مؤهلة لنجوم التقييم، حتى لو جاءت التقييمات من Widget خارجي. وممنوع أيضًا التقييمات المزيفة أو المحفّزة دون إفصاح (أُضيف في 24 يوليو 2026). | 🔵 **لن نضع تقييمات في البيانات المنظمة إطلاقًا.** التقييمات الحقيقية تُجمع في Google Business Profile. |

### 7.3 أدوات التحقق
- Rich Results Test: https://search.google.com/test/rich-results
- Schema Markup Validator: https://validator.schema.org/ (هو الأداة المناسبة لـ WebSite/Site Name، لأن Rich Results Test لا يدعم أسماء المواقع).

---

## 8. تجربة الصفحة وCore Web Vitals

المصادر: https://developers.google.com/search/docs/appearance/page-experience و https://developers.google.com/search/docs/appearance/core-web-vitals و https://web.dev/articles/vitals

### 8.1 العتبات الرسمية (عند النسبة المئوية 75 من زيارات الموبايل والكمبيوتر)
| المقياس | يقيس | جيد |
|---|---|---|
| **LCP** | سرعة التحميل | ≤ 2.5 ثانية |
| **INP** | الاستجابة للتفاعل | ≤ 200 ملّي ثانية |
| **CLS** | الاستقرار البصري | ≤ 0.1 |

- INP أصبح مقياسًا مستقرًا في 2024 بديلًا عن FID.

### 8.2 علاقة تجربة الصفحة بالترتيب (بدقة)
- "Core Web Vitals are used by our ranking systems."
- "There is no single signal". لا توجد إشارة واحدة اسمها Page Experience.
- 🔴 **الملاءمة (Relevance) تتفوق**: Google تعرض المحتوى الأكثر صلة "حتى لو كانت تجربة الصفحة دون المستوى".
- النتيجة المثالية **لا تضمن** الصدارة، وملاحقة الكمال قد لا تكون أفضل استغلال للوقت.

### 8.3 أسئلة التقييم الذاتي لتجربة الصفحة
- هل مقاييس Core Web Vitals جيدة؟
- هل الصفحة على HTTPS؟
- هل تعرض بشكل جيد على الموبايل؟
- هل تخلو من الإعلانات المفرطة والنوافذ المنبثقة المزعجة (Intrusive Interstitials)؟
- هل المحتوى الرئيسي سهل التمييز؟

🔵 **قرار المشروع:** هدف عملي: كل الصفحات "جيدة" في المقاييس الثلاثة على الموبايل. لا نوافذ منبثقة عند الدخول. زر واتساب عائم صغير لا يغطي المحتوى.

---

## 9. الفهرسة على أساس الموبايل (Mobile-First Indexing)

المصدر: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing

- 🔴 Google تفهرس وترتب بناءً على **نسخة الموبايل**.
- 🟡 التصميم المتجاوب (Responsive) هو الموصى به، وهو ما سنستخدمه.
- 🔴 **نفس المحتوى الأساسي** على الموبايل والكمبيوتر. الأكورديون والتبويبات مقبولة.
- 🔴 "Don't lazy-load primary content upon user interaction". Google لن تضغط أو تمرر أو تكتب لتحميل المحتوى.
- 🟡 نفس العناوين والبيانات المنظمة والـ Title والـ Meta ونص Alt على الإصدارين.

🔵 **قرار المشروع:** كل المحتوى الأساسي موجود في HTML الثابت. JavaScript يُستخدم فقط للتفاعل (القائمة، والأكورديون)، **وليس لحقن المحتوى**.

---

## 10. عناوين الصفحات (Title Links)

المصدر: https://developers.google.com/search/docs/appearance/title-link

- 🔴 كل صفحة يجب أن تحتوي `<title>`.
- 🟡 وصفي وموجز. تجنب العناوين المبهمة مثل "الرئيسية".
- ⚪ **لا يوجد حد أقصى رسمي للطول**. Google تقتطع حسب عرض الشاشة.
- 🔴 تجنب حشو الكلمات والعناوين المكررة أو القوالب المتطابقة.
- 🟡 اسم العلامة التجارية باختصار في البداية أو النهاية، مع فاصل (`-` أو `|` أو `:`).
- 🟡 العنوان الرئيسي المرئي (H1) يجب أن يكون مميزًا وواضحًا.
- 🟡 لغة العنوان = لغة المحتوى الأساسي (العربية).
- Google قد تعيد كتابة العنوان إذا كان مكررًا، أو يحتوي سنة قديمة، أو لا يطابق المحتوى.

🔵 **قرار المشروع:** صيغة موحدة: `[الموضوع الأساسي للصفحة] | شركة الناقل`. نتجنب وضع السنة في العنوان إلا إذا حُدّث المحتوى فعليًا.

---

## 11. المقتطفات (Meta Description)

المصدر: https://developers.google.com/search/docs/appearance/snippet

- 🟡 Google تبني المقتطف **غالبًا من محتوى الصفحة**، و"أحيانًا" تستخدم Meta Description.
- ⚪ لا يوجد حد رسمي للطول.
- 🟡 فريدة لكل صفحة، وتحتوي معلومات مفيدة (الخدمة، والمنطقة، وطريقة التواصل)، **وليست قائمة كلمات**.

---

## 12. الصور

المصدر: https://developers.google.com/search/docs/appearance/google-images

- 🔴 استخدم `<img src>`. **Google لا تفهرس صور CSS Background.**
- الصيغ المدعومة: BMP وGIF وJPEG وPNG و**WebP** وSVG و**AVIF**.
- 🟡 أسماء ملفات قصيرة ووصفية (مثل `furniture-packing-riyadh.webp` وليس `IMG0023.jpg`).
- 🟡 **Alt هو "أهم سمة"**: وصفي ودقيق وبدون حشو.
- 🟡 صور متجاوبة عبر `srcset`/`sizes` أو `<picture>` مع `<img>` احتياطي.
- 🟡 صورة مفضلة للصفحة عبر `og:image` أو البيانات المنظمة، تكون ذات صلة وبدقة عالية، وليست شعارًا.
- 🟡 استخدام نفس رابط الصورة بشكل ثابت.

🔵 **قرار المشروع:** صورة الـ Hero تُحمّل بـ `fetchpriority="high"` وبدون lazy-loading. باقي الصور `loading="lazy"`، وكل الصور تحمل `width` و`height` لمنع CLS. **الصور يجب أن تكون حقيقية من نشاط الشركة** (انظر الأسئلة المعلّقة).

---

## 13. Favicon واسم الموقع

المصادر: https://developers.google.com/search/docs/appearance/favicon-in-search و https://developers.google.com/search/docs/appearance/site-names

**Favicon:**
- `<link rel="icon" href="...">` في الصفحة الرئيسية.
- مربع (1:1). الحد الأدنى 8×8، و**الموصى به أكبر من 48×48 بكسل**.
- الصيغ المدعومة: ICO وPNG وGIF وJPEG وBMP وغيرها. (**WebP وSVG غير مدرجتين** في القائمة الرسمية.)
- يجب ألا يُحجب الملف في robots.txt.

🔵 **قرار المشروع:** favicon بصيغة PNG بحجم 96×96 أو 192×192، إضافة إلى `favicon.ico`.

**اسم الموقع:** بيانات `WebSite` منظمة في الصفحة الرئيسية بالجذر، تحتوي `name` و`url`، مع تناسق الاسم في `og:site_name` والـ Title.

---

## 14. ملخص تنفيذي: قائمة الالتزام لموقع الناقل

### ✅ سنفعل
1. HTML ثابت كامل المحتوى، وJS للتفاعل فقط.
2. Title وMeta وH1 فريدة لكل صفحة.
3. `rel="canonical"` ذاتي ومطلق في كل صفحة.
4. HTTPS + نطاق موحد + شرطة مائلة أخيرة + 301 لكل البدائل.
5. روابط `<a href>` حقيقية، وBreadcrumbs، ولا صفحات يتيمة.
6. Sitemap بروابط canonical فقط، وlastmod حقيقي، بدون priority/changefreq.
7. robots.txt بسيط لا يحجب الموارد، و noindex لصفحة 404 فقط ومثيلاتها.
8. JSON-LD: Organization وWebSite وBreadcrumbList وArticle، وLocalBusiness **عند توفر عنوان حقيقي**.
9. صور WebP/AVIF بأبعاد محددة، وAlt وصفي، وأسماء ملفات وصفية.
10. استهداف LCP ≤ 2.5 ثانية، وINP ≤ 200 ملّي ثانية، وCLS ≤ 0.1.
11. Tailwind مُجمّع للإنتاج (CLI build) وليس CDN.
12. مراجعة بشرية من صاحب الشركة لكل محتوى قبل النشر.

### ❌ لن نفعل
1. صفحات أحياء أو مدن متشابهة يتغير فيها الاسم فقط (**Doorway**).
2. فقرات تسرد أسماء الأحياء والمدن (**Keyword Stuffing**).
3. توليد عشرات الصفحات دون قيمة (**Scaled Content Abuse**).
4. نسخ أو إعادة صياغة محتوى المنافسين (**Scraping**).
5. تقييمات أو شهادات عملاء مخترعة، أو AggregateRating للشركة نفسها.
6. عنوان أو هاتف أو سجل تجاري أو صور غير حقيقية.
7. Meta Keywords.
8. شراء روابط أو تبادلها.
9. نص مخفي، أو Cloaking، أو تحويلات مخادعة.
10. تحديث التواريخ دون تحديث فعلي للمحتوى.
11. الاعتماد على FAQPage أو HowTo للحصول على نتائج منسقة.
12. نوافذ منبثقة تغطي المحتوى.

---

## 15. المصادر الرسمية التي تمت قراءتها (13 ديسمبر 2026)

| # | الصفحة | الرابط |
|---|---|---|
| 1 | SEO Starter Guide | https://developers.google.com/search/docs/fundamentals/seo-starter-guide |
| 2 | Search Essentials | https://developers.google.com/search/docs/essentials |
| 3 | Technical Requirements | https://developers.google.com/search/docs/essentials/technical |
| 4 | Spam Policies | https://developers.google.com/search/docs/essentials/spam-policies |
| 5 | Helpful Content | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |
| 6 | Gen AI Content | https://developers.google.com/search/docs/fundamentals/using-gen-ai-content |
| 7 | Crawling & Indexing | https://developers.google.com/search/docs/crawling-indexing |
| 8 | Canonicalization | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls |
| 9 | Build Sitemap | https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap |
| 10 | robots.txt | https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt |
| 11 | URL Structure | https://developers.google.com/search/docs/crawling-indexing/url-structure |
| 12 | Crawlable Links | https://developers.google.com/search/docs/crawling-indexing/links-crawlable |
| 13 | Robots Meta Tag | https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag |
| 14 | Redirects | https://developers.google.com/search/docs/crawling-indexing/301-redirects |
| 15 | Multi-regional/Language | https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites |
| 16 | Mobile-First Indexing | https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing |
| 17 | Structured Data Intro | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data |
| 18 | Structured Data Policies | https://developers.google.com/search/docs/appearance/structured-data/sd-policies |
| 19 | LocalBusiness | https://developers.google.com/search/docs/appearance/structured-data/local-business |
| 20 | Organization | https://developers.google.com/search/docs/appearance/structured-data/organization |
| 21 | Breadcrumb | https://developers.google.com/search/docs/appearance/structured-data/breadcrumb |
| 22 | Article | https://developers.google.com/search/docs/appearance/structured-data/article |
| 23 | Review Snippet | https://developers.google.com/search/docs/appearance/structured-data/review-snippet |
| 24 | Search Gallery | https://developers.google.com/search/docs/appearance/structured-data/search-gallery |
| 25 | FAQPage (أعاد سجل التحديثات) | https://developers.google.com/search/docs/appearance/structured-data/faqpage |
| 26 | Page Experience | https://developers.google.com/search/docs/appearance/page-experience |
| 27 | Core Web Vitals (Search) | https://developers.google.com/search/docs/appearance/core-web-vitals |
| 28 | Web Vitals | https://web.dev/articles/vitals |
| 29 | Title Links | https://developers.google.com/search/docs/appearance/title-link |
| 30 | Snippets | https://developers.google.com/search/docs/appearance/snippet |
| 31 | Google Images | https://developers.google.com/search/docs/appearance/google-images |
| 32 | Favicon | https://developers.google.com/search/docs/appearance/favicon-in-search |
| 33 | Site Names | https://developers.google.com/search/docs/appearance/site-names |

### حدود التحقق (للشفافية)
- صفحة FAQPage أعادت سجل تحديثات Google بدلًا من الدليل. معلومة إيقاف FAQ مأخوذة من السجل الرسمي نفسه، لا من مقال خارجي.
- صفحة Intrusive Interstitials لم تُقرأ مباشرة (مذكورة كرابط فقط داخل صفحة Page Experience): https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials. سنراجعها في مرحلة التصميم.
- حالة HowTo وSitelinks Search Box: غير موجودين في معرض النتائج المنسقة الحالي، لكن تاريخ إيقافهما لم يُتحقق منه في هذه الجولة. هذا لا يؤثر على المشروع لأننا لن نستخدمهما.
- لم أجد في وثائق Google إرشادات SEO خاصة بـ RTL أو `dir`.
