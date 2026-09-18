"use client";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FadeInSection } from "@/components/FadeInSection";
import { useLang } from "@/lib/i18n/LangContext";
import { audiovisualEntries } from "@/lib/data/other";

export default function AudiovisualPage() {
  const { t } = useLang();

  const tv = audiovisualEntries.filter((e) => e.kind === "tv");
  const podcasts = audiovisualEntries.filter((e) => e.kind === "podcast");

  return (
    <>
      <Nav />
      <main className="px-6 pt-32 pb-24 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <FadeInSection>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal">
              {t("other_kicker")}
            </p>
            <h1 className="font-serif text-4xl text-fg sm:text-5xl">
              {t("audiovisual_heading")}
            </h1>
            <p className="mt-6 max-w-xl text-base text-fg/70">
              {t("audiovisual_intro")}
            </p>
          </FadeInSection>

          <FadeInSection delayMs={150}>
            <h2 className="mt-16 border-t border-white/[0.09] pt-10 font-serif text-2xl text-fg">
              {t("audiovisual_tv_heading")}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {tv.map((entry) => (
                <div
                  key={entry.id}
                  className="aspect-video overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br from-teal/15 to-bg-alt"
                >
                  <span className="flex h-full items-center justify-center font-serif text-sm text-fg/30">
                    TV placeholder
                  </span>
                </div>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection delayMs={150}>
            <h2 className="mt-16 border-t border-white/[0.09] pt-10 font-serif text-2xl text-fg">
              {t("audiovisual_podcast_heading")}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {podcasts.map((entry) => (
                <div
                  key={entry.id}
                  className="aspect-square overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br from-amber/15 to-bg-alt"
                >
                  <span className="flex h-full items-center justify-center font-serif text-sm text-fg/30">
                    Podcast placeholder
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
