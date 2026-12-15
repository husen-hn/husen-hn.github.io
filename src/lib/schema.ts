import type { Lang } from "../i18n/ui";

// Keep in sync with `site`/`base` in astro.config.mjs (read from Astro when available)
const SITE_ORIGIN = (import.meta.env.SITE ?? "https://apos.ir").replace(/\/$/, "");
const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, "");
const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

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
      "Software Engineer building production mobile, web, and POS-integrated applications with Flutter, Python, and Django. Specialized in AI agents & RAG, LangGraph, Clean Architecture, and BLoC state management.",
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
      "AI Agents",
      "LangGraph",
      "RAG",
      "Prompt Engineering",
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

export function organizationSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Hossein Hassannejad",
    alternateName: "حسین حسن‌نژاد",
    description:
      "Flutter & Backend Engineer building production mobile, web, and POS-integrated applications. AI agents & RAG, LangGraph, Clean Architecture, BLoC.",
    url: SITE_URL,
    logo: `${SITE_URL}/og-default.png`,
    inLanguage: lang,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Urmia",
      addressCountry: "IR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "husen.hn@proton.me",
        contactType: "customer service",
        availableLanguage: ["en", "fa"],
      },
    ],
    sameAs: [
      "https://github.com/husen-hn",
      "https://www.linkedin.com/in/hossein-hassannejad",
    ],
  };
}

export function softwareApplicationSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Nyx Converter",
    alternateName: ["nyx_converter", "Nyx Converter Flutter Package"],
    applicationCategory: "DeveloperTool",
    operatingSystem: "Flutter",
    description:
      "Open-source Flutter package for audio/video format, codec, and resolution transformation.",
    url: "https://github.com/xaus-group/nyx_converter",
    applicationSuite: "Freemake",
    inLanguage: lang,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

export function serviceSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Agents & RAG",
    alternateName: "AI Agents and Retrieval-Augmented Generation",
    description:
      "Autonomous LangGraph agents, RAG pipelines, and prompt engineering to automate workflows and ground answers in your own data.",
    serviceType: "AI Consulting",
    provider: { "@id": PERSON_ID },
    areaServed: { "@type": "Country", name: "Worldwide" },
    availableChannel: {
      "@type": "ServiceChannel",
      availableLanguage: ["en", "fa"],
    },
    url: `${SITE_URL}/en/how-i-help/`,
    inLanguage: lang,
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
