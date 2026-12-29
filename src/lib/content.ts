/**
 * All site copy and project data lives here, typed, so components stay purely presentational.
 */

/** Public URL of the deployed site (sitemap, robots, metadata). */
export const SITE_URL = "https://marcjuvanteny.vercel.app";

export const CONTACT = {
  email: "Marc7253@gmail.com",
  /** Subject every email link on the site pre-fills. */
  mailSubject: "Hello Marc — about a role",
  location: "Olot, Spain · EU citizen · Open to relocate",
  phone: "+34 635 164 057",
  phoneHref: "tel:+34635164057",
  linkedin: "https://www.linkedin.com/in/marc-juvanteny/",
  github: "https://github.com/MarcJuvanteny",
  /** Served from public/. */
  cv: "/MJuvanteny_CV.pdf",
  whatsapp: "https://wa.me/34635164057",
} as const;

/** mailto: link with the site's subject (and an optional body). */
export const mailto = (body?: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(CONTACT.mailSubject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** First screen: what a recruiter needs before scrolling. */
export const HERO = {
  name: "Marc Juvanteny",
  role: "Frontend & AI Engineer",
  facts: [
    "Olot, Spain",
    "EU citizen",
    "Open to relocate",
    "English C1",
    "Italian B2",
    "Catalan & Spanish native",
    "Available now",
  ],
} as const;

/** A link button under a Work card. The first one is also where the card's cover and title go. */
export interface ProjectLink {
  label: string;
  href: string;
  /** Language of the page, when it is not English (shown as "In Catalan"). */
  lang?: string;
}

/** Demo account shown under the buttons: a note, and/or values with a Copy button each. */
export interface DemoAccess {
  note?: string;
  credentials?: readonly { label: string; value: string }[];
}

/** Everything the project popup shows. Work and Arkham projects are both turned into this. */
export interface ProjectDetailData {
  name: string;
  /** Mono line above the name, e.g. "EdTech · AI". */
  meta: string;
  cover: { src: string; width: number; height: number };
  /** Small label over the cover, e.g. "Fictional demo data". */
  caption?: string;
  /** Same pill as on the card (what kind of project it is), repeated inside the popup. */
  status?: { label: string; live?: boolean };
  about: string;
  mine: string;
  stack?: string;
  /** Key facts, shown as a list (TrackFlow's metrics). */
  proof?: readonly string[];
  links: readonly ProjectLink[];
  demo?: DemoAccess;
}

export interface WorkProject {
  name: string;
  tag: string;
  sub: string;
  /** Colour screenshot (1200×627); a `-bw` sibling (e.g. `sejus-bw.jpg`) must exist next to it. */
  image: string;
  alt: string;
  /** Small label over the cover, e.g. "Fictional demo data". */
  caption?: string;
  /** Pill at the top of the card saying what kind of project it is. `live` gets the green pill. */
  status: { label: string; live?: boolean };
  /** Key facts shown on the card itself, as proof. */
  proof?: readonly string[];
  /** Popup: what the project is, what I did, and the stack. */
  about: string;
  mine: string;
  stack: string;
  /** One line per link, the main one first (it is drawn filled). Each opens in a new tab. */
  links: readonly ProjectLink[];
  demo?: DemoAccess;
}

export const WORK: readonly WorkProject[] = [
  {
    name: "SeJus",
    tag: "EdTech · AI",
    sub: "Gradebook, competencies & AI comments · Next.js · Claude",
    image: "/img/sejus.jpg",
    alt: "SeJus: gradebook with AI student tracking (fictional demo data)",
    caption: "Fictional demo data",
    status: { label: "Live pilot · used by 30+ teachers", live: true },
    about:
      "AI-assisted grading app used by 30+ teachers. Teachers spend their evenings on assessment admin. SeJus gives them those evenings back. Grade by class and term, track every student's competencies, plan the week on a calendar, and print reports when the term ends. Claude drafts a personalised comment for each child from their grades, and the teacher has the final word.",
    mine: "Built with my brother, a teacher for over 15 years, who brought the classroom side: what teachers actually need. I designed and built the product: the interface, the front end, a database with row-level security so each school sees only its own data, and the Claude integration, with privacy designed with GDPR in mind from day one.",
    stack: "Next.js · React · Supabase · Claude API · Zod · Vitest · Vercel",
    links: [
      { label: "Live app", href: "https://sejusedu.com", lang: "Catalan" },
      { label: "Storybook", href: "https://sejusstorybook.vercel.app" },
      { label: "UI kit (PDF)", href: "/docs/sejus-ui-kit.pdf" },
      { label: "GitHub", href: "https://github.com/MarcJuvanteny/APP-EDUCACI-" },
    ],
    // Demo login (demo@sejusedu.com) removed on 2026-12-29 while the demo account is checked; Marc will say when to restore it.
  },
  {
    name: "TrackFlow",
    tag: "AI backoffice",
    sub: "RAG agent & RFP workflow · LangGraph · Qdrant",
    image: "/img/trackflow-cover.jpg",
    alt: "TrackFlow: RAG customer support agent",
    status: { label: "AI capstone · fictional company" },
    proof: [
      "RAG agent answering only from company documents",
      "Retrieval threshold calibrated on a 40-query test set",
      "Prompt-injection guardrails",
      "Read-only MCP tool allowlist",
      "Tested FastAPI services",
    ],
    about:
      "An AI back office for a fictional last-mile logistics company with warehouses in Los Angeles and Zaragoza. A support agent answers only from company documents and refuses prompt-injection attempts. Incoming RFPs are split by department, drafted by AI and approved by each department head. My capstone for AI Engineering at 4Geeks Academy (completed Nov 2026).",
    mine: "I built it end to end: the LangGraph support agent and its guardrails, the multi-agent RFP workflow with human approval, an MCP server with per-tool OAuth scopes so the agent can read but never write, the FastAPI services and the Next.js back office.",
    stack: "Next.js · TypeScript · LangGraph · Qdrant · MCP · FastAPI · Redis · Postgres",
    links: [
      { label: "Live demo", href: "https://trackflow-ai-backoffice.vercel.app" },
      { label: "Storybook", href: "https://trackflow-ai-backoffice.vercel.app/storybook" },
      { label: "UI kit (PDF)", href: "https://trackflow-ai-backoffice.vercel.app/trackflow-ui-kit.pdf" },
      { label: "GitHub", href: "https://github.com/MarcJuvanteny/trackflow-ai-backoffice" },
    ],
    demo: { note: "Live demo: fictional data and scripted AI answers. On the login page, choose “Continue as guest”." },
  },
  {
    name: "La Carmanyola",
    tag: "Brand · Web app",
    sub: "Brand · Web app · AI dashboard · Supabase",
    image: "/img/carmanyola.jpg",
    alt: "La Carmanyola: brand, web app and AI dashboard",
    status: { label: "Concept project · simulated data" },
    about:
      "Every city eats the same lunch: pizza, burgers, poke bowls. La Carmanyola brings back the food from here. Slow-cooked Catalan classics, to take away, in the lunchbox Barcelona's factory workers carried a century ago. Order online, pick up in ten minutes, and earn a free dessert with a loyalty card that lives in your phone's wallet. Behind the counter, Gemini spots the regulars who stopped coming and drafts the message to bring them back, and the owner has the final word. The restaurant is fictional. Every decision was made as if it opened tomorrow.",
    mine: "Everything, solo: the concept and the name, the brand identity and its manual, the launch campaign and the packaging, the product and interface design, the front end in Next.js with a component library documented in Storybook, and an owner dashboard where AI turns sales data into campaigns.",
    stack: "Next.js · TypeScript · Supabase · Stripe · Wallet passes · Gemini · Storybook",
    links: [
      { label: "Demo", href: "https://la-carmanyola.vercel.app/panel", lang: "Catalan" },
      { label: "Website", href: "https://la-carmanyola.vercel.app", lang: "Catalan" },
      { label: "Storybook", href: "https://la-carmanyola.vercel.app/storybook" },
      { label: "UI kit", href: "/docs/la-carmanyola-ui-kit.pdf" },
      { label: "Case study", href: "https://github.com/MarcJuvanteny/LA_CARMANYOLA/blob/main/docs/cas-estudi.md" },
      { label: "GitHub", href: "https://github.com/MarcJuvanteny/LA_CARMANYOLA" },
    ],
    demo: { note: "Demo: the login page shows the demo account credentials." },
  },
];

export interface ArkhamProject {
  name: string;
  /** What the project is. */
  about: string;
  /** What I did on it. */
  mine: string;
  /** Shown uncropped: intrinsic size lets next/image keep each image's own aspect ratio. */
  cover: { src: string; width: number; height: number };
  gallery: string[];
  tag: string;
  year: string;
  /** Word before the year: "Released" (shows, podcasts) by default, "Launched" for websites. */
  dateLabel?: string;
  /** Short description shown in the list row. */
  ds: string;
  role: string;
  client: string;
  url: string;
}

export const ARKHAM: readonly ArkhamProject[] = [
  {
    name: "Sensecues",
    about:
      "Ticketing with a soul. Sensecues is a platform built for performing-arts companies who were tired of big ticketing giants: local, “Km0” ticketing, greener by design, and fairer for the people putting on the show. Audiences browse what's on, pick a seat and pay in a few taps; companies run every performance from one place.",
    mine: "I took it from blank page to live product: the commercial website, the app companies use to manage their shows and the gateway where tickets are sold. I also ran the project, keeping client, design and development moving in the same direction.",
    cover: { src: "/img/sensecues-5.jpg", width: 1600, height: 655 },
    gallery: ["sensecues-1", "sensecues-3", "sensecues-2", "sensecues-4", "sensecues-5", "sensecues-6"].map((n) => `/img/${n}.jpg`),
    tag: "Web · App · PM",
    year: "2024",
    ds: "Ticketing platform website, ticket management app and payment gateway",
    dateLabel: "Launched",
    role: "Web & app design, project management",
    client: "Sensecues",
    url: "https://sensecues.cat/",
  },
  {
    name: "Pescadors",
    about:
      "“We are fishers, and our heart beats with the sea.” The fishers of Cap de Creus have worked the same waters for generations, and their producer organisation fights to keep that tradition alive: sustainable fishing, a protected natural park and a community that guards its territory.",
    mine: "I designed the whole website, giving a centuries-old trade a voice that feels proud, clear and contemporary, from the first structure to the final screens.",
    cover: { src: "/img/pescadors-1.jpg", width: 1600, height: 770 },
    gallery: ["pescadors-1", "pescadors-2", "pescadors-3"].map((n) => `/img/${n}.jpg`),
    tag: "Website",
    year: "2025",
    ds: "Pescadors del Cap de Creus · producer organisation",
    dateLabel: "Launched",
    role: "Web design",
    client: "Pescadors del Cap de Creus",
    url: "https://pescadorsdelcapdecreus.cat/",
  },
  {
    name: "Tres Vides",
    about:
      "A 3Cat video podcast where conversation is the show. Guests sit around the table in a neon-lit studio and talk openly, and each episode opens with a hook that has to win the audience in the first minutes.",
    mine: "I worked on production and post-production, and I edited the opening three minutes of every episode: the part that decides whether you keep watching.",
    cover: { src: "/img/tresvides-2.jpg", width: 1600, height: 900 },
    gallery: ["tresvides-1", "tresvides-2"].map((n) => `/img/${n}.jpg`),
    tag: "Video podcast",
    year: "2025",
    ds: "Production and post-production",
    role: "Production · Post-production",
    client: "3Cat",
    url: "https://www.3cat.cat/3cat/tres-vides/",
  },
  {
    name: "Cors",
    about:
      "Cors, una crònica de Clavé is a 3Cat drama podcast that brings back Josep Anselm Clavé, the man who filled Catalonia with workers' choirs in the 19th century. Told episode by episode through the people around him, it mixes history, music and fiction.",
    mine: "I edited and produced the series, shaping the rhythm of every episode, and designed its logo. The illustrations are by Clara Linares.",
    cover: { src: "/img/cors-1.jpg", width: 669, height: 378 },
    gallery: ["cors-2", "cors-1", "cors-3", "cors-5"].map((n) => `/img/${n}.jpg`),
    tag: "Drama podcast",
    year: "2025",
    ds: "Cors, una crònica de Clavé · editing, production, logo",
    role: "Editing · Production · Logo",
    client: "3Cat",
    url: "https://www.3cat.cat/3cat/cors-una-cronica-de-clave/",
  },
  {
    name: "Sala 113",
    about:
      "A podcast by the Catalan Department of Culture that opens the archives and turns old documents into stories: forgotten crimes, letters that changed history, lives hidden in a file. Two seasons of “histories arxivades” told like thrillers.",
    mine: "I edited both seasons, turning hours of narration, voices and sound into tight, gripping episodes.",
    cover: { src: "/img/sala113-1.jpg", width: 1600, height: 534 },
    gallery: [1, 2, 3, 4, 5, 6, 7].map((n) => `/img/sala113-${n}.jpg`),
    tag: "Podcast",
    year: "2024–25",
    ds: "Podcast for the Department of Culture · two seasons",
    role: "Editing",
    client: "Departament de Cultura",
    url: "https://www.3cat.cat/3cat/sala-113/",
  },
  {
    name: "Gran",
    about:
      "A 3Cat series that dives into great books and the worlds behind them, from El zoo d'en Pitus to La pell freda or Incendis. Each episode has its own visual universe, as bold as the book it celebrates.",
    mine: "I worked in pre-production: researching each book, finding the material and preparing everything the team needed before shooting.",
    cover: { src: "/img/gran-1.jpg", width: 1600, height: 900 },
    gallery: ["gran-1", "gran-2", "gran-3"].map((n) => `/img/${n}.jpg`),
    tag: "Series",
    year: "2025",
    ds: "Pre-production and archive research",
    role: "Pre-production",
    client: "3Cat",
    url: "https://www.3cat.cat/3cat/gran/",
  },
];

/** "The path": one stage per stop, oldest first. `image` is the colour file; the B/W twin is `<name>-bw.jpg`. */
export interface PathStage {
  /** The big label over the photo. */
  big: string;
  years: string;
  title: string;
  place: string;
  desc: string;
  /** No image: the green pixel card with `</>` stands in. */
  image?: string;
  /** The last stage: title in green. */
  now?: boolean;
}

export const PATH: readonly PathStage[] = [
  {
    big: "2016",
    years: "2016 – 2018",
    title: "Higher Vocational Diploma in Graphic Design",
    place: "Escola d'Art d'Olot",
    desc: "Where I learned the craft: type, print and the hand.",
    image: "/img/path/path-olot.jpg",
  },
  {
    big: "2018",
    years: "2018 – 2023",
    title: "BA in Graphic Design",
    place: "Escola Superior d'Art de Catalunya",
    desc: "Design with intent, from concept to system.",
    image: "/img/path/path-esdap.jpg",
  },
  {
    big: "2021",
    years: "2021",
    title: "Erasmus",
    place: "Udine, Italy",
    desc: "Studying design in Italian. That's where my B2 comes from.",
    image: "/img/path/path-udine.jpg",
  },
  {
    big: "2022",
    years: "2022 – 2024",
    title: "Digital Product Designer",
    place: "Arkham Studio",
    desc: "Web and apps for real clients, plus TV and podcasts for 3Cat.",
    image: "/img/path/path-arkham.jpg",
  },
  {
    big: "2025",
    years: "2025 – 2026",
    title: "A year in Australia",
    place: "Working in English",
    desc: "Living and working in English, far from home.",
    image: "/img/path/path-australia.jpg",
  },
  {
    big: "2026",
    years: "2026",
    title: "AI Engineering",
    place: "4Geeks Academy",
    desc: "From designing products to building AI into them.",
    image: "/img/path/path-4geeks.jpg", // a screenshot of this portfolio's own code
  },
  {
    big: "Now",
    years: "Now",
    title: "Frontend & AI Engineer",
    place: "Open to work",
    desc: "Design. Build. Tell.",
    now: true, // no photo: a green-outlined card that links to the contact section
  },
];
