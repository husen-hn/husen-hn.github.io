import type { Lang } from "../i18n/ui";

// ⚠️ Update this to your real domain — must match `site` in astro.config.mjs
const SITE_URL = "https://your-domain.com";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function personSchema(_lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Hossein Hassannejad",
    alternateName: "حسین حسن‌نژاد",
    jobTitle: "Flutter & Backend Engineer",
    description:
      "Software Engineer building production mobile, web, and POS-integrated applications with Flutter, Python, and Django.",
    url: SITE_URL,
    image: `${SITE_URL}/og-default.png`,
    knowsLanguage: ["en", "fa"],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "BLoC",
      "Python",
      "Django",
      "POS Systems",
      "WebSockets",
    ],
    sameAs: [
      "https://github.com/husen-hn",
      "https://www.linkedin.com/in/hossein-hassannejad",
    ],
  };
}

export function websiteSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Hossein Hassannejad — Portfolio",
    description: "Portfolio, blog, and services of Hossein Hassannejad.",
    inLanguage: lang,
    publisher: { "@id": PERSON_ID },
  };
}

export interface ArticleInput {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  lang: Lang;
  image?: string;
}

export function articleSchema(input: ArticleInput) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": input.url },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: input.lang,
    image: input.image ?? `${SITE_URL}/og-default.png`,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
