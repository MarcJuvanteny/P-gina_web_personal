"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FadeInSection } from "@/components/FadeInSection";
import { useLang } from "@/lib/i18n/LangContext";
import { projects } from "@/lib/data/projects";

const ACCENT_TEXT: Record<string, string> = {
  coral: "text-coral",
  teal: "text-teal",
  amber: "text-amber",
};

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();

  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }
  const project = projects[index];

  return (
    <>
      <Nav />
      <main className="px-6 pt-32 pb-24 sm:px-10">
        <div className="mx-auto max-w-3xl">
          <FadeInSection>
            <Link
              href="/#projects"
              className="text-sm text-fg/60 underline decoration-white/20 underline-offset-4 hover:text-fg"
            >
              ← {t("project_back")}
            </Link>
          </FadeInSection>

          <FadeInSection delayMs={100}>
            <p
              className={`mt-8 font-mono text-xs uppercase tracking-[0.2em] ${ACCENT_TEXT[project.accent]}`}
            >
              {t("projects_kicker")}
            </p>
            <h1 className="mt-3 font-serif text-4xl text-fg sm:text-5xl">
              {t("project_name_placeholder")} {index + 1}
            </h1>
          </FadeInSection>

          <FadeInSection delayMs={200}>
            <div className="mt-8 grid grid-cols-2 gap-6 border-y border-white/[0.09] py-6 text-sm sm:grid-cols-3">
              <div>
                <p className="text-fg/45">{t("project_role_label")}</p>
                <p className="mt-1 text-fg/80">{t("project_role_placeholder")}</p>
              </div>
              <div>
                <p className="text-fg/45">{t("project_stack_label")}</p>
                <p className="mt-1 text-fg/80">{project.tags.join(" · ")}</p>
              </div>
              <div>
                <p className="text-fg/45">{t("project_year_label")}</p>
                <p className="mt-1 text-fg/80">{t("project_year_placeholder")}</p>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delayMs={300}>
            <div className="mt-10 aspect-video overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br from-white/[0.06] to-bg-alt">
              <span className="flex h-full items-center justify-center font-serif text-sm text-fg/30">
                Image placeholder
              </span>
            </div>
          </FadeInSection>

          <FadeInSection delayMs={400}>
            <p className="mt-10 text-base leading-relaxed text-fg/70 sm:text-lg">
              {t("project_body_placeholder")}
            </p>
          </FadeInSection>
        </div>
      </main>
      <Footer />
    </>
  );
}
