import content from "@/content/content.json";
import { DEFAULT_LOCALE, type Locale, type Localized } from "./i18n";

interface SkillColumnData {
  id: string;
  title: Localized;
  items: Localized[];
}

export interface SkillColumn {
  id: string;
  title: string;
  items: string[];
}

/** The Design / Build / Tell skill columns, resolved to one locale. */
export function getSkills(locale: Locale = DEFAULT_LOCALE): SkillColumn[] {
  return (content.skills as SkillColumnData[]).map((c) => ({
    id: c.id,
    title: c.title[locale],
    items: c.items.map((item) => item[locale]),
  }));
}
