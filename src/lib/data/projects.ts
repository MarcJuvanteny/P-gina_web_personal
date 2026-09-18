export type Project = {
  slug: string;
  tags: string[];
  accent: "coral" | "teal" | "amber";
};

// Placeholder projects — names/descriptions are resolved via i18n
// (project_name_placeholder / project_desc_placeholder) until real
// case studies are written.
export const projects: Project[] = [
  { slug: "project-one", tags: ["React", "Next.js"], accent: "coral" },
  { slug: "project-two", tags: ["Supabase", "AI"], accent: "teal" },
  { slug: "project-three", tags: ["Next.js", "Design"], accent: "amber" },
];
