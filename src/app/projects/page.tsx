"use client";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FadeInSection } from "@/components/FadeInSection";
import { useLang } from "@/lib/i18n/LangContext";
import { projects } from "@/lib/data/projects";
import { ProjectCarousel, type CarouselItem } from "@/components/ProjectCarousel";

export default function ProjectsIndexPage() {
  const { t } = useLang();

  const items: CarouselItem[] = projects.map((project, i) => ({
    id: project.slug,
    href: `/projects/${project.slug}`,
    title: `${t("project_name_placeholder")} ${i + 1}`,
    subtitle: t("project_desc_placeholder"),
    tags: project.tags,
    accent: project.accent,
  }));

  return (
    <>
      <Nav />
      <main className="pt-24">
        <div className="mx-auto max-w-6xl px-6 pt-16 sm:px-10">
          <FadeInSection>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-fg/45">
              {t("projects_kicker")}
            </p>
            <h1 className="font-serif text-4xl text-fg sm:text-5xl">
              {t("projects_heading")}
            </h1>
          </FadeInSection>
        </div>
        <ProjectCarousel heading="" items={items} />
      </main>
      <Footer />
    </>
  );
}
