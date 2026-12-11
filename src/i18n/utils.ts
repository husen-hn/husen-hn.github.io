import { ui, defaultLang, type Lang, type UIKey } from "./ui";

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
