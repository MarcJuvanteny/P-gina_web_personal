import {
  Atom,
  Triangle,
  Database,
  FileCode2,
  PenTool,
  Palette,
  Sparkles,
  Clapperboard,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/lib/i18n/translations";

export type Skill = {
  icon: LucideIcon;
  labelKey: TranslationKey;
};

// lucide-react has no brand marks for React/Next.js/Supabase/Tailwind, so
// these use the closest generic icon instead. TODO: swap for real brand
// glyphs (SVG) once available.
export const skills: Skill[] = [
  { icon: Atom, labelKey: "skill_react" },
  { icon: Triangle, labelKey: "skill_nextjs" },
  { icon: Database, labelKey: "skill_supabase" },
  { icon: FileCode2, labelKey: "skill_typescript" },
  { icon: PenTool, labelKey: "skill_figma" },
  { icon: Palette, labelKey: "skill_tailwind" },
  { icon: Sparkles, labelKey: "skill_ai" },
  { icon: Clapperboard, labelKey: "skill_audiovisual" },
];
