"use client";

import { useLang } from "@/lib/i18n/LangContext";
import { FadeInSection } from "./FadeInSection";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="border-t border-white/[0.09] px-6 py-24 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-[minmax(0,320px)_1fr] sm:items-center">
        <FadeInSection>
          <div className="aspect-[4/5] w-full max-w-xs overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br from-teal/15 to-bg-alt">
            <span className="flex h-full items-center justify-center font-serif text-sm text-fg/30">
              Portrait placeholder
            </span>
          </div>
        </FadeInSection>

        <div>
          <FadeInSection>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-fg/45">
              {t("about_kicker")}
            </p>
            <h2 className="font-serif text-3xl text-fg sm:text-4xl">
              {t("about_heading")}
            </h2>
          </FadeInSection>
          <FadeInSection delayMs={150}>
            <p className="mt-6 max-w-xl text-base text-fg/70 sm:text-lg">
              {t("about_paragraph")}
            </p>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
