import type { Lang } from "../i18n/ui";

export interface ArticlePreview {
  lang: Lang;
  badge: string;
  meta: string;
  title: string;
  desc: string;
  href: string;
}

export const articlePreviews: ArticlePreview[] = [
  {
    lang: "en",
    badge: "EN",
    meta: "5 min read · Architecture",
    title: "Why Offline-First Architecture Saves Retail & POS Revenue",
    desc: "How local caching with Hive and SQLite keeps checkouts running when store Wi-Fi drops, and syncs cleanly with Django backends.",
    href: "/en/blog/offline-first-pos",
  },
  {
    lang: "fa",
    badge: "فارسی",
    meta: "۶ دقیقه مطالعه · محصول و کسب‌وکار",
    title: "چرا استارتاپ‌ها برای MVP باید سراغ فلاتر و معماری تمیز بروند؟",
    desc: "بررسی واقعی هزینه، سرعت انتشار همزمان در اندروید، آیفون و وب، و جلوگیری از بازنویسی کد در زمان رشد کسب‌وکار.",
    href: "/fa/blog/flutter-mvp",
  },
  {
    lang: "en",
    badge: "EN",
    meta: "6 min read · Engineering",
    title: "Bridging Flutter Clients with Python & Django Backends at Scale",
    desc: "Standardizing Dio, Freezed models, and REST/WebSocket contracts to eliminate runtime surprises for growing product teams.",
    href: "/en/blog/flutter-django",
  },
];
