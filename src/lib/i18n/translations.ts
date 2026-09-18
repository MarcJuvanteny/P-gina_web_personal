export type Lang = "en" | "es" | "ca";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "ca", label: "CA" },
];

export const DEFAULT_LANG: Lang = "en";

export type TranslationKey = keyof typeof translations.en;

export const translations = {
  en: {
    nav_logo: "M.",
    nav_projects: "Projects",
    nav_about: "About",
    nav_contact: "Contact",

    hero_kicker: "Frontend developer — React · Next.js",
    hero_title_line1: "Knowing every step means",
    hero_title_line2: "every project grows in form,",
    hero_title_line3: "not just in function.",
    hero_subtitle:
      "Design, production and development — because understanding the whole process is the only way to build well.",
    hero_cta_primary: "View projects",
    hero_cta_secondary: "Get in touch",

    projects_kicker: "Selected work",
    projects_heading: "Projects",
    projects_view_all: "View all projects",
    project_tag_placeholder: "Technology",
    project_name_placeholder: "Project name",
    project_desc_placeholder:
      "One line about the real problem you solved and its impact.",
    project_back: "Back to projects",
    project_body_placeholder:
      "This case study is still being written. It will walk through the problem, the constraints, the decisions made along the way, and the outcome — from idea to form to system.",
    project_role_label: "Role",
    project_role_placeholder: "Frontend developer",
    project_stack_label: "Stack",
    project_year_label: "Year",
    project_year_placeholder: "2026",

    other_kicker: "The other side",
    other_heading: "Design & audiovisual",
    other_view_audiovisual: "Audiovisual",
    other_view_design: "Design",
    other_item_desc_placeholder: "Placeholder caption for this piece.",

    audiovisual_heading: "Audiovisual",
    audiovisual_intro:
      "Television programming and podcast production — placeholder entries, real credits coming soon.",
    audiovisual_tv_heading: "TV",
    audiovisual_podcast_heading: "Podcasts",

    design_heading: "Design",
    design_intro:
      "Personal and conceptual graphic design work — placeholder entries, real pieces coming soon.",

    skills_heading: "Skills",

    about_kicker: "About",
    about_heading: "A hybrid perspective",
    about_paragraph:
      "Placeholder paragraph: a frontend developer with a background in graphic design and audiovisual production, now building web products with AI woven into the process — this is where the real introduction will go.",

    contact_kicker: "Contact",
    contact_heading: "Let's build something with form.",
    contact_cta: "Say hello",
    contact_email_label: "Email",
    contact_linkedin_label: "LinkedIn",
    contact_github_label: "GitHub",

    footer_rights: "All rights reserved.",
    footer_location: "Barcelona, Catalunya",

    skill_react: "React",
    skill_nextjs: "Next.js",
    skill_supabase: "Supabase",
    skill_typescript: "TypeScript",
    skill_figma: "Figma",
    skill_tailwind: "Tailwind CSS",
    skill_ai: "AI applied",
    skill_audiovisual: "Audiovisual production",

    not_found_heading: "Not found",
    not_found_body: "This page doesn't exist yet.",
  },
  es: {
    nav_logo: "M.",
    nav_projects: "Proyectos",
    nav_about: "Sobre mí",
    nav_contact: "Contacto",

    hero_kicker: "Frontend developer — React · Next.js",
    hero_title_line1: "Conocer cada paso hace",
    hero_title_line2: "que cada proyecto crezca en forma,",
    hero_title_line3: "no solo en función.",
    hero_subtitle:
      "Diseño, producción y desarrollo — porque entender todo el proceso es la única forma de construir bien.",
    hero_cta_primary: "Ver proyectos",
    hero_cta_secondary: "Hablemos",

    projects_kicker: "Trabajo seleccionado",
    projects_heading: "Proyectos",
    projects_view_all: "Ver todos los proyectos",
    project_tag_placeholder: "Tecnología",
    project_name_placeholder: "Nombre del proyecto",
    project_desc_placeholder:
      "Una línea sobre el problema real que resolviste y su impacto.",
    project_back: "Volver a proyectos",
    project_body_placeholder:
      "Este caso de estudio todavía se está redactando. Recorrerá el problema, las restricciones, las decisiones tomadas por el camino y el resultado — de la idea a la forma y al sistema.",
    project_role_label: "Rol",
    project_role_placeholder: "Frontend developer",
    project_stack_label: "Stack",
    project_year_label: "Año",
    project_year_placeholder: "2026",

    other_kicker: "El otro lado",
    other_heading: "Diseño y audiovisual",
    other_view_audiovisual: "Audiovisual",
    other_view_design: "Diseño",
    other_item_desc_placeholder: "Pie de foto placeholder para esta pieza.",

    audiovisual_heading: "Audiovisual",
    audiovisual_intro:
      "Programación de TV y producción de podcasts — entradas placeholder, créditos reales próximamente.",
    audiovisual_tv_heading: "TV",
    audiovisual_podcast_heading: "Podcasts",

    design_heading: "Diseño",
    design_intro:
      "Trabajo de diseño gráfico personal y conceptual — entradas placeholder, piezas reales próximamente.",

    skills_heading: "Habilidades",

    about_kicker: "Sobre mí",
    about_heading: "Una perspectiva híbrida",
    about_paragraph:
      "Párrafo placeholder: un frontend developer con formación en diseño gráfico y producción audiovisual, que ahora construye productos web integrando IA en el proceso — aquí irá la introducción real.",

    contact_kicker: "Contacto",
    contact_heading: "Construyamos algo con forma.",
    contact_cta: "Escríbeme",
    contact_email_label: "Email",
    contact_linkedin_label: "LinkedIn",
    contact_github_label: "GitHub",

    footer_rights: "Todos los derechos reservados.",
    footer_location: "Barcelona, Catalunya",

    skill_react: "React",
    skill_nextjs: "Next.js",
    skill_supabase: "Supabase",
    skill_typescript: "TypeScript",
    skill_figma: "Figma",
    skill_tailwind: "Tailwind CSS",
    skill_ai: "IA aplicada",
    skill_audiovisual: "Producción audiovisual",

    not_found_heading: "No encontrado",
    not_found_body: "Esta página todavía no existe.",
  },
  ca: {
    nav_logo: "M.",
    nav_projects: "Projectes",
    nav_about: "Sobre mi",
    nav_contact: "Contacte",

    hero_kicker: "Frontend developer — React · Next.js",
    hero_title_line1: "Conèixer cada pas fa",
    hero_title_line2: "que cada projecte creixi en forma,",
    hero_title_line3: "no només en funció.",
    hero_subtitle:
      "Disseny, producció i desenvolupament — perquè entendre tot el procés és l'única manera de construir bé.",
    hero_cta_primary: "Veure projectes",
    hero_cta_secondary: "Parlem",

    projects_kicker: "Treball seleccionat",
    projects_heading: "Projectes",
    projects_view_all: "Veure tots els projectes",
    project_tag_placeholder: "Tecnologia",
    project_name_placeholder: "Nom del projecte",
    project_desc_placeholder:
      "Una línia sobre el problema real que vas resoldre i el seu impacte.",
    project_back: "Tornar a projectes",
    project_body_placeholder:
      "Aquest cas d'estudi encara s'està redactant. Recorrerà el problema, les restriccions, les decisions preses pel camí i el resultat — de la idea a la forma i al sistema.",
    project_role_label: "Rol",
    project_role_placeholder: "Frontend developer",
    project_stack_label: "Stack",
    project_year_label: "Any",
    project_year_placeholder: "2026",

    other_kicker: "L'altre costat",
    other_heading: "Disseny i audiovisual",
    other_view_audiovisual: "Audiovisual",
    other_view_design: "Disseny",
    other_item_desc_placeholder: "Peu de foto placeholder per a aquesta peça.",

    audiovisual_heading: "Audiovisual",
    audiovisual_intro:
      "Programació de TV i producció de pòdcasts — entrades placeholder, crèdits reals properament.",
    audiovisual_tv_heading: "TV",
    audiovisual_podcast_heading: "Pòdcasts",

    design_heading: "Disseny",
    design_intro:
      "Treball de disseny gràfic personal i conceptual — entrades placeholder, peces reals properament.",

    skills_heading: "Habilitats",

    about_kicker: "Sobre mi",
    about_heading: "Una perspectiva híbrida",
    about_paragraph:
      "Paràgraf placeholder: un frontend developer amb formació en disseny gràfic i producció audiovisual, que ara construeix productes web integrant IA en el procés — aquí anirà la introducció real.",

    contact_kicker: "Contacte",
    contact_heading: "Construïm alguna cosa amb forma.",
    contact_cta: "Escriu-me",
    contact_email_label: "Email",
    contact_linkedin_label: "LinkedIn",
    contact_github_label: "GitHub",

    footer_rights: "Tots els drets reservats.",
    footer_location: "Barcelona, Catalunya",

    skill_react: "React",
    skill_nextjs: "Next.js",
    skill_supabase: "Supabase",
    skill_typescript: "TypeScript",
    skill_figma: "Figma",
    skill_tailwind: "Tailwind CSS",
    skill_ai: "IA aplicada",
    skill_audiovisual: "Producció audiovisual",

    not_found_heading: "No trobat",
    not_found_body: "Aquesta pàgina encara no existeix.",
  },
} satisfies Record<Lang, Record<string, string>>;
