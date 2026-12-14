// توليد JSON-LD من البيانات فقط (لا نص يدوي في الصفحات).
// القواعد: كيان شركة واحد بمعرف @id (D14). MovingCompany (نوع من LocalBusiness) فقط مع عنوان حقيقي معلن (D4)، وإلا Organization.
// ممنوع: FAQPage (D3)، وAggregateRating/Review ذاتية (D2).
"use strict";
const { abs } = require("./helpers.js");

function orgType(site) {
  return site.serviceAreaOnly === false && site.address ? "MovingCompany" : "Organization";
}

function organization(ctx, full) {
  const s = ctx.site;
  const o = { "@type": orgType(s), "@id": abs(ctx, "/#organization"), name: s.name };
  if (!full) return o;
  o.alternateName = [s.shortName, s.nameEn].filter(Boolean);
  o.url = abs(ctx, "/");
  if (s.phone) o.telephone = s.phone;
  if (s.email) o.email = s.email;
  if (s.logo) o.logo = abs(ctx, s.logo);
  if (s.foundingYear) o.foundingDate = String(s.foundingYear);
  const sameAs = [s.googleProfileUrl, ...(s.social || []).map((x) => x.url)].filter(Boolean);
  if (sameAs.length) o.sameAs = sameAs;
  o.areaServed = { "@type": "City", name: "الرياض" };
  if (o["@type"] === "MovingCompany") {
    const a = s.address;
    o.address = {
      "@type": "PostalAddress",
      streetAddress: a.street || undefined,
      addressLocality: a.city || "الرياض",
      postalCode: a.postalCode || undefined,
      addressCountry: a.country || "SA",
    };
    if (Array.isArray(s.openingHours) && s.openingHours.length)
      o.openingHoursSpecification = s.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
    if (s.address.mapUrl) o.hasMap = s.address.mapUrl;
  }
  return o;
}

function build(ctx, trail) {
  const p = ctx.page;
  if (p.type === "error") return null;
  const url = abs(ctx, p.path);
  const graph = [];
  const fullOrg = ["home", "about", "contact"].includes(p.id);

  if (p.id === "home")
    graph.push({ "@type": "WebSite", "@id": abs(ctx, "/#website"), url: abs(ctx, "/"), name: ctx.site.name, alternateName: ctx.site.shortName, inLanguage: "ar", publisher: { "@id": abs(ctx, "/#organization") } });
  graph.push(organization(ctx, fullOrg));

  const pageType = p.schemaType || (p.type === "hub" || p.type === "blog" ? "CollectionPage" : "WebPage");
  const webpage = {
    "@type": pageType,
    "@id": url + "#webpage",
    url,
    name: p.title,
    description: p.description || undefined,
    inLanguage: "ar",
    isPartOf: { "@id": abs(ctx, "/#website") },
    about: p.id === "home" || fullOrg ? { "@id": abs(ctx, "/#organization") } : undefined,
    dateModified: p.lastmod || undefined,
  };
  if (trail.length > 1) {
    webpage.breadcrumb = { "@id": url + "#breadcrumb" };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: trail.map((t, i) => {
        const item = { "@type": "ListItem", position: i + 1, name: t.crumb };
        if (i < trail.length - 1) item.item = abs(ctx, t.path);
        return item;
      }),
    });
  }
  graph.unshift(webpage);

  // Service: لا تُنتج نتيجة منسقة في Google، لكنها توضح الخدمة والمزود. تُستخدم فقط في صفحات الخدمات والمناطق
  if (p.serviceType && ["service", "region", "neighborhood", "hub", "city"].includes(p.type))
    graph.push({
      "@type": "Service",
      "@id": url + "#service",
      name: p.h1,
      serviceType: p.serviceType,
      url,
      provider: { "@id": abs(ctx, "/#organization") },
      areaServed: { "@type": "City", name: "الرياض" },
    });

  if (p.type === "article") {
    graph.push({
      "@type": "BlogPosting",
      "@id": url + "#article",
      headline: p.h1,
      description: p.description || undefined,
      image: ctx.image ? { "@type": "ImageObject", url: abs(ctx, ctx.image.src), width: ctx.image.width, height: ctx.image.height } : undefined,
      datePublished: p.published || undefined,
      dateModified: p.lastmod || p.published || undefined,
      inLanguage: "ar",
      mainEntityOfPage: { "@id": url + "#webpage" },
      // الكاتب: شخص إن حُدد للمقال، وإلا الشركة نفسها (اختيار صاحب الشركة: "اكتب اسم الشركة")
      author: p.author ? { "@type": "Person", name: p.author.name, url: p.author.url || undefined } : { "@id": abs(ctx, "/#organization") },
      publisher: { "@id": abs(ctx, "/#organization") },
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

module.exports = { build };
