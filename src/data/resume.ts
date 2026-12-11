import type { Lang } from "../i18n/ui";

type Bi = Record<Lang, string>;

export type ResumeTag = "flutter" | "backend" | "realtime";

export interface Experience {
  tags: ResumeTag[];
  title: Bi;
  date: Bi;
  badge: string;
  bullets?: Bi[];
  paragraph?: Bi;
}

export const experience: Experience[] = [
  {
    tags: ["backend", "realtime"],
    title: {
      en: "Software Engineer — Posiran",
      fa: "مهندس نرم‌افزار — پوزایران (Posiran)",
    },
    date: {
      en: "Dec 2025 – Present · POS & Interactive Kiosks",
      fa: "آذر ۱۴۰۴ تا اکنون · POS و کیوسک‌های تعاملی",
    },
    badge: "Python · Django · POS",
    bullets: [
      {
        en: "Design and develop software solutions for interactive kiosks and Point of Sale (POS) terminals.",
        fa: "طراحی و توسعه راهکارهای نرم‌افزاری برای کیوسک‌های تعاملی و پایانه‌های فروش (POS).",
      },
      {
        en: "Integrate backend services using Python and Django for secure, reliable POS-to-server data exchange.",
        fa: "یکپارچه‌سازی سرویس‌های بک‌اند با پایتون و جنگو برای تبادل امن و پایدار داده.",
      },
      {
        en: "Improve hardware-software communication flows to increase transaction reliability and payment speed.",
        fa: "بهبود ارتباط سخت‌افزار و نرم‌افزار برای افزایش سرعت پرداخت و پایداری تراکنش‌ها.",
      },
    ],
  },
  {
    tags: ["flutter"],
    title: {
      en: "Flutter Developer — Kavoshgaran Novin Tamim",
      fa: "توسعه‌دهنده فلاتر — کاوشگران نوین تمیم",
    },
    date: {
      en: "Dec 2024 – Dec 2025 · Flutter Web",
      fa: "آذر ۱۴۰۳ تا آذر ۱۴۰۴ · فلاتر وب",
    },
    badge: "BLoC · MVVM · Dio",
    bullets: [
      {
        en: "Developed and maintained a scalable Flutter web application using BLoC and MVVM architecture.",
        fa: "توسعه و نگهداری اپلیکیشن وب مقیاس‌پذیر فلاتر با معماری BLoC و MVVM.",
      },
      {
        en: "Improved application performance via refined state management and multi-layer caching strategies.",
        fa: "بهبود سرعت اجرا با بهینه‌سازی مدیریت وضعیت و پیاده‌سازی کش چندلایه.",
      },
      {
        en: "Standardized API integration patterns with Dio and Freezed to reduce runtime errors.",
        fa: "استانداردسازی الگوی ارتباط با API با استفاده از Dio و Freezed برای کاهش خطاها.",
      },
    ],
  },
  {
    tags: ["flutter"],
    title: {
      en: "Public Relations Department — Military Service",
      fa: "بخش روابط عمومی — خدمت سربازی",
    },
    date: {
      en: "2022 – 2024 · Internal Workflows",
      fa: "۱۴۰۱ – ۱۴۰۳ · ابزارهای داخلی",
    },
    badge: "Flutter · Content",
    paragraph: {
      en: "Completed mandatory military service; supported internal communications, content production, and small-scale Flutter applications for internal workflows.",
      fa: "انجام خدمت سربازی؛ پشتیبانی از ارتباطات داخلی، تولید محتوا و ساخت اپلیکیشن‌های کوچک فلاتر برای فرآیندهای داخلی.",
    },
  },
  {
    tags: ["flutter", "realtime"],
    title: {
      en: "Mobile Application Developer — Code Parser",
      fa: "توسعه‌دهنده اپلیکیشن موبایل — کد پارسر (Code Parser)",
    },
    date: {
      en: "Apr 2021 – Jun 2022 · Remote",
      fa: "فروردین ۱۴۰۰ – خرداد ۱۴۰۱ · ریموت",
    },
    badge: "Firebase · Jitsi · Hive",
    bullets: [
      {
        en: "Shipped multiple production Flutter apps with Firebase, Jitsi video calls, WebSockets live chat, and push notifications.",
        fa: "انتشار چندین اپلیکیشن فلاتر با امکانات تماس ویدیویی Jitsi، چت آنلاین WebSockets و نوتیفیکیشن.",
      },
      {
        en: "Added offline support using Hive and SQLite local storage and improved media loading performance.",
        fa: "افزودن پشتیبانی آفلاین با Hive و SQLite و بهینه‌سازی بارگذاری رسانه.",
      },
      {
        en: "Modernized legacy codebases using Clean Architecture principles and GetX where appropriate.",
        fa: "بازسازی کدبیس‌های قدیمی با اصول Clean Architecture و GetX.",
      },
    ],
  },
  {
    tags: ["flutter"],
    title: {
      en: "Mobile Application Developer Intern — Deca Soft",
      fa: "کارآموز توسعه موبایل — دکا سافت (Deca Soft)",
    },
    date: { en: "Nov 2020 – Apr 2021", fa: "آبان ۱۳۹۹ – فروردین ۱۴۰۰" },
    badge: "Bloc · Provider · i18n",
    paragraph: {
      en: "Contributed to Flutter e-commerce features, REST API integration, Play Store release workflows, and multilingual app support.",
      fa: "مشارکت در پیاده‌سازی امکانات فروشگاهی فلاتر، اتصال REST API، انتشار در گوگل‌پلی و چندزبانه‌سازی.",
    },
  },
];

export interface SkillGroup {
  label: Bi;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: { en: "Mobile & Web", fa: "موبایل و وب" },
    items: ["Flutter", "Dart", "Flutter Web"],
  },
  {
    label: { en: "Architecture & State", fa: "معماری و مدیریت وضعیت" },
    items: ["Clean Architecture", "BLoC / Cubit", "MVVM", "Riverpod", "GetX"],
  },
  {
    label: { en: "Data, Offline & Real-Time", fa: "داده، آفلاین و بلادرنگ" },
    items: [
      "Dio / Retrofit",
      "Hive / SQLite",
      "WebSockets",
      "Jitsi",
      "Firebase",
    ],
  },
  {
    label: { en: "Backend & Tooling", fa: "بک‌اند و ابزارها" },
    items: ["Python", "Django", "GitHub Actions"],
  },
];

export const languagesList: Bi[] = [
  { en: "Persian — Native", fa: "فارسی — زبان مادری" },
  { en: "Turkish — Conversational", fa: "ترکی — مکالمه روان" },
  {
    en: "English — Intermediate (Technical)",
    fa: "انگلیسی — متوسط (درک متون فنی)",
  },
];

export interface Project {
  title: string;
  desc: Bi;
}

export const keyProjects: Project[] = [
  {
    title: "Nyx Converter · pub.dev",
    desc: {
      en: "Published Flutter package for audio/video format, codec, and media transformation.",
      fa: "پکیج منتشرشده فلاتر در pub.dev برای تبدیل فرمت و کدک‌های صوتی و تصویری.",
    },
  },
  {
    title: "ARMINFX · Mobile & Web",
    desc: {
      en: "Forex & trading education platform with courses, signals, news, and calculator.",
      fa: "پلتفرم آموزش فارکس و ترید شامل دوره‌ها، سیگنال‌ها، اخبار و ماشین‌حساب تخصصی.",
    },
  },
  {
    title: "Freemake · Flutter App",
    desc: {
      en: "Media conversion app built on Nyx Converter for format and resolution processing.",
      fa: "اپلیکیشن تبدیل رسانه مبتنی بر Nyx Converter با قابلیت تنظیم فرمت و رزولوشن.",
    },
  },
  {
    title: "SilentMoon · Template",
    desc: {
      en: "Multilingual meditation app template built with BLoC and intl localization.",
      fa: "قالب چندزبانه اپلیکیشن مدیتیشن با معماری تمیز BLoC و intl.",
    },
  },
];

export const contactLinks = [
  {
    icon: "mail",
    href: "mailto:hosseinspell@gmail.com",
    label: "hosseinspell@gmail.com",
    ltr: true,
  },
  { icon: "call", href: null, label: "(+98) 933 711 3412", ltr: true },
  {
    icon: "public",
    href: "https://husen.netlify.app",
    label: "husen.netlify.app",
    ltr: true,
  },
  {
    icon: "code",
    href: "https://github.com/husen-hn",
    label: "github.com/husen-hn",
    ltr: true,
  },
  {
    icon: "work",
    href: "https://www.linkedin.com/in/hossein-hassannejad",
    label: "linkedin.com/in/hossein-hassannejad",
    ltr: true,
  },
];
