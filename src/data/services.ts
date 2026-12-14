import type { UIKey } from "../i18n/ui";

export interface Package {
  icon: string;
  tagKey: UIKey;
  tagColor: "green" | "orange";
  titleKey: UIKey;
  descKey: UIKey;
  bullets: [UIKey, UIKey, UIKey];
  ctaKey: UIKey;
}

export const packages: Package[] = [
  {
    icon: "smartphone",
    tagKey: "pkg1Tag",
    tagColor: "green",
    titleKey: "pkg1Title",
    descKey: "pkg1Desc",
    bullets: ["pkg1L1", "pkg1L2", "pkg1L3"],
    ctaKey: "pkg1Cta",
  },
  {
    icon: "point_of_sale",
    tagKey: "pkg2Tag",
    tagColor: "green",
    titleKey: "pkg2Title",
    descKey: "pkg2Desc",
    bullets: ["pkg2L1", "pkg2L2", "pkg2L3"],
    ctaKey: "pkg2Cta",
  },
  {
    icon: "architecture",
    tagKey: "pkg3Tag",
    tagColor: "orange",
    titleKey: "pkg3Title",
    descKey: "pkg3Desc",
    bullets: ["pkg3L1", "pkg3L2", "pkg3L3"],
    ctaKey: "pkg3Cta",
  },
  {
    icon: "auto_awesome",
    tagKey: "pkg4Tag",
    tagColor: "orange",
    titleKey: "pkg4Title",
    descKey: "pkg4Desc",
    bullets: ["pkg4L1", "pkg4L2", "pkg4L3"],
    ctaKey: "pkg4Cta",
  },
];

export interface Step {
  labelKey: UIKey;
  titleKey: UIKey;
  descKey: UIKey;
}

export const processSteps: Step[] = [
  { labelKey: "stepLabel1", titleKey: "step1Title", descKey: "step1Desc" },
  { labelKey: "stepLabel2", titleKey: "step2Title", descKey: "step2Desc" },
  { labelKey: "stepLabel3", titleKey: "step3Title", descKey: "step3Desc" },
];
