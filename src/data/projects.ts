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
  extraLinks?: { label: Bi; href: string }[];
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
      href: "https://github.com/xaus-group/nyx_converter",
    },
    extraLinks: [
      { label: { en: "Application", fa: "برنامه" }, href: "https://freemake-app.netlify.app/" },
    ],
  },
];
