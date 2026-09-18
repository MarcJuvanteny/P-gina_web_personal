"use client";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ProjectCarousel, type CarouselItem } from "@/components/ProjectCarousel";
import { SkillsGrid } from "@/components/SkillsGrid";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useLang } from "@/lib/i18n/LangContext";
import { projects } from "@/lib/data/projects";
import { otherItems } from "@/lib/data/other";

export default function Home() {
  const { t } = useLang();

  const projectItems: CarouselItem[] = projects.map((project, i) => ({
    id: project.slug,
    href: `/projects/${project.slug}`,
    title: `${t("project_name_placeholder")} ${i + 1}`,
    subtitle: t("project_desc_placeholder"),
    tags: project.tags,
    accent: project.accent,
  }));

  const otherCarouselItems: CarouselItem[] = otherItems.map((item, i) => ({
    id: item.id,
    href: item.href,
    title:
      item.category === "audiovisual"
        ? t("other_view_audiovisual")
        : t("other_view_design"),
    subtitle: `${t("other_item_desc_placeholder")} ${i + 1}`,
    accent: item.accent,
  }));

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProjectCarousel
          id="projects"
          kicker={t("projects_kicker")}
          heading={t("projects_heading")}
          items={projectItems}
          viewAllHref="/projects"
          viewAllLabel={t("projects_view_all")}
        />
        <ProjectCarousel
          id="other"
          kicker={t("other_kicker")}
          heading={t("other_heading")}
          items={otherCarouselItems}
        />
        <SkillsGrid />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
