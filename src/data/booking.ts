import type { Lang } from "../i18n/ui";

export interface TimeSlot {
  value: string;
  label: Record<Lang, string>;
}

export const timeSlots: TimeSlot[] = [
  { value: "10:30", label: { en: "10:30 AM", fa: "۱۰:۳۰ صبح" } },
  { value: "14:00", label: { en: "2:00 PM", fa: "۲:۰۰ ظهر" } },
  { value: "16:30", label: { en: "4:30 PM", fa: "۴:۳۰ عصر" } },
  { value: "19:00", label: { en: "7:00 PM", fa: "۷:۰۰ شب" } },
];
