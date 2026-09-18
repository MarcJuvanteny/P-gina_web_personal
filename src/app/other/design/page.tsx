"use client";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FadeInSection } from "@/components/FadeInSection";
import { useLang } from "@/lib/i18n/LangContext";
import { designEntries } from "@/lib/data/other";

const ACCENT_GRADIENT: Record<string, string> = {
  coral: "from-coral/15",
  teal: "from-teal/15",
  amber: "from-amber/15",
};

export default function DesignPage() {
  const { t } = useLang();

  return (
    <>
      <Nav />
      <main className="px-6 pt-32 pb-24 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <FadeInSection>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-amber">
              {t("other_kicker")}
            </p>
            <h1 className="font-serif text-4xl text-fg sm:text-5xl">
              {t("design_heading")}
            </h1>
            <p className="mt-6 max-w-xl text-base text-fg/70">
              {t("design_intro")}
            </p>
          </FadeInSection>

          <FadeInSection delayMs={150}>
            <div className="mt-16 grid gap-6 border-t border-white/[0.09] pt-10 sm:grid-cols-2">
              {designEntries.map((entry) => (
                <div
                  key={entry.id}
                  className={`aspect-[4/5] overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br ${ACCENT_GRADIENT[entry.accent]} to-bg-alt`}
                >
                  <span className="flex h-full items-center justify-center font-serif text-sm text-fg/30">
                    Design placeholder
                  </span>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </main>
      <Footer />
    </>
  );
}
