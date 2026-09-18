"use client";

import { useLang } from "@/lib/i18n/LangContext";
import { skills } from "@/lib/data/skills";
import { FadeInSection } from "./FadeInSection";

export function SkillsGrid() {
  const { t } = useLang();

  return (
    <section className="border-t border-white/[0.09] px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 className="font-serif text-3xl text-fg sm:text-4xl">
            {t("skills_heading")}
          </h2>
        </FadeInSection>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:grid-cols-4">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <FadeInSection key={skill.labelKey} delayMs={i * 60}>
                <div className="flex flex-col items-center gap-3 text-center">
                  <Icon className="h-7 w-7 text-fg/70" strokeWidth={1.5} />
                  <span className="text-xs text-fg/55">{t(skill.labelKey)}</span>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
