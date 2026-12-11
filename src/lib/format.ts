import type { Lang } from "../i18n/ui";

export function formatReadTime(minutes: number, lang: Lang): string {
  if (lang === "fa") {
    return `${minutes.toLocaleString("fa-IR")} دقیقه مطالعه`;
  }
  return `${minutes} min read`;
}

export function formatDate(date: Date, lang: Lang): string {
  if (lang === "fa") {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "long",
    }).format(date);
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
  }).format(date);
}
