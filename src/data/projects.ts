import type { Lang } from "../i18n/ui";

type Bi = Record<Lang, string>;

export interface Project {
  title: Bi;
  meta: Bi;
  desc: Bi;
  tag: Bi;
  tagColor: "green" | "orange";
  tech: string;
  action: { label: Bi; type: "book" | "github" | "pub"; href?: string };
}

export const projects: Project[] = [
  {
    title: {
      en: "Posiran — POS & Kiosk Suite",
      fa: "پوزایران — نرم‌افزار POS و کیوسک",
    },
    meta: {
      en: "Software Engineer · Dec 2025 – Present",
      fa: "مهندس نرم‌افزار · آذر ۱۴۰۴ تا اکنون",
    },
    desc: {
      en: "Engineered hardware-software communication flows for interactive kiosks and Point of Sale terminals, backed by Python & Django services for faster, zero-drop payment processing.",
      fa: "طراحی و بهینه‌سازی ارتباط سخت‌افزار و نرم‌افزار برای کیوسک‌های تعاملی و پایانه‌های فروش همراه با سرویس‌های پایتون و جنگو برای پردازش سریع تراکنش‌ها.",
    },
    tag: { en: "POS + Django", fa: "POS + Django" },
    tagColor: "green",
    tech: "Python · Django · POS Hardware",
    action: {
      label: { en: "Discuss build", fa: "مشاوره پروژه" },
      type: "book",
    },
  },
  {
    title: {
      en: "ARMINFX — Trading & Education",
      fa: "ARMINFX — پلتفرم آموزش و ترید",
    },
    meta: {
      en: "Flutter Mobile & Web Platform",
      fa: "اپلیکیشن موبایل و وب فلاتر",
    },
    desc: {
      en: "Cross-platform Forex education and live trading hub featuring structured video courses, real-time news channels, trading signals, and a built-in Forex calculator.",
      fa: "پلتفرم جامع آموزش فارکس شامل دوره‌های ویدیویی، کانال‌های خبری، سیگنال‌های معاملاتی و ماشین‌حساب تخصصی فارکس در موبایل و وب.",
    },
    tag: { en: "Mobile + Web", fa: "موبایل + وب" },
    tagColor: "green",
    tech: "Flutter · BLoC · REST APIs",
    action: {
      label: { en: "View on GitHub", fa: "مشاهده در گیت‌هاب" },
      type: "github",
      href: "https://github.com/husen-hn",
    },
  },
  {
    title: { en: "Nyx Converter & Freemake", fa: "Nyx Converter و Freemake" },
    meta: {
      en: "Published Flutter Package + App",
      fa: "پکیج منتشرشده فلاتر + اپلیکیشن",
    },
    desc: {
      en: "Authored and published an open-source Flutter package for audio/video format, codec, and resolution transformation, powering the Freemake media converter app.",
      fa: "طراحی و انتشار پکیج متن‌باز تبدیل فرمت و کدک‌های صوتی و تصویری در pub.dev و استفاده از آن در اپلیکیشن Freemake.",
    },
    tag: { en: "pub.dev", fa: "pub.dev" },
    tagColor: "orange",
    tech: "Dart · FFmpeg · Media",
    action: {
      label: { en: "Inspect Package", fa: "بررسی پکیج" },
      type: "pub",
      href: "https://pub.dev",
    },
  },
  {
    title: {
      en: "SilentMoon — Multilingual App",
      fa: "SilentMoon — قالب چندزبانه",
    },
    meta: { en: "Clean Architecture Template", fa: "معماری تمیز و بومی‌سازی" },
    desc: {
      en: "Multilingual meditation app architecture built with BLoC and intl localization, designed for founders launching in both global and Persian-speaking markets.",
      fa: "قالب اپلیکیشن مدیتیشن با پشتیبانی کامل از چندزبانه‌سازی بر پایه BLoC و intl برای ورود سریع به بازارهای مختلف.",
    },
    tag: { en: "EN / FA Ready", fa: "فارسی / انگلیسی" },
    tagColor: "green",
    tech: "Flutter · BLoC · intl",
    action: {
      label: { en: "View on GitHub", fa: "مشاهده در گیت‌هاب" },
      type: "github",
      href: "https://github.com/husen-hn",
    },
  },
];
