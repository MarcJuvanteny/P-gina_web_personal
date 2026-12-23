/**
 * All site copy and project data lives here, typed, so components stay purely presentational.
 */

export const CONTACT = {
  email: "Marc7253@gmail.com",
  phone: "+34 635 164 057",
  phoneHref: "tel:+34635164057",
  linkedin: "https://www.linkedin.com/in/marc-juvanteny/",
  github: "https://github.com/MarcJuvanteny",
  /** Served from public/. */
  cv: "/MJuvanteny_CV.pdf",
  whatsapp: "34635164057",
  linkedinLabel: "/in/marc-juvanteny",
} as const;

/** "Ask Juve" chat in the contact section. No model behind it: every question ends in the same reply. */
export const CHAT = {
  quick: [
    {
      q: "Are you open to relocation?",
      a: "Yes. I'm based in Olot, Catalonia, and happy to relocate within Europe. English C1, Catalan, Spanish and Italian B2.",
    },
    { q: "When can you start?", a: "Right away. I'm available now." },
    {
      q: "Why should we hire you?",
      a: "You get three profiles in one: I design, I build, and I can tell the story of what we made. And I've been shipping real work for real clients since 2022.",
    },
  ],
  replyTitle: "Want to talk to Juve? Talk to Juve.",
  replyText: "Real conversations still beat prompts.",
  greeting: "Hi Marc! I saw your portfolio. ",
  mailSubject: "Hi Marc, from your portfolio",
  /** "No, I'm not interested" label after each click; one past the end hides the button. */
  noSteps: ["No, I'm not interested", "Sure?", "Really?", "Come on…", "ok :(", "·"],
} as const;

/** A link button under a Work card. The first one is also where the card's cover and title go. */
export interface ProjectLink {
  label: string;
  href: string;
}

/** Demo account shown under the buttons: a note, and/or values with a Copy button each. */
export interface DemoAccess {
  note?: string;
  credentials?: readonly { label: string; value: string }[];
}

export interface WorkProject {
  name: string;
  tag: string;
  sub: string;
  /** Colour screenshot; a `-bw` sibling (e.g. `sejus-bw.jpg`) must exist next to it. */
  image: string;
  alt: string;
  /** One line per link. Each opens in a new tab. */
  links: readonly ProjectLink[];
  demo?: DemoAccess;
}

export const WORK: readonly WorkProject[] = [
  {
    name: "SeJus",
    tag: "EdTech · AI",
    sub: "You teach. SeJus does the rest · Next.js · Claude AI",
    image: "/img/sejus.jpg",
    alt: "SeJus: gradebook with AI student tracking",
    links: [
      { label: "Live app", href: "https://sejusedu.com" },
      { label: "Storybook", href: "https://sejusstorybook.vercel.app" },
      { label: "UI kit (PDF)", href: "/docs/sejus-ui-kit.pdf" },
      { label: "GitHub", href: "https://github.com/MarcJuvanteny/APP-EDUCACI-" },
    ],
    demo: {
      credentials: [
        { label: "Email", value: "demo@sejusedu.com" },
        { label: "Password", value: "SejusDemo2026" },
      ],
    },
  },
  {
    name: "TrackFlow",
    tag: "AI backoffice",
    sub: "RAG agent & RFP workflow · LangGraph · Qdrant",
    image: "/img/trackflow.jpg",
    alt: "TrackFlow: RAG customer support agent",
    links: [{ label: "GitHub", href: "https://github.com/MarcJuvanteny/trackflow-ai-backoffice" }],
  },
  {
    name: "La Carmanyola",
    tag: "Brand · Web app",
    sub: "Brand · Web app · AI dashboard · Supabase",
    image: "/img/carmanyola.jpg",
    alt: "La Carmanyola: brand, web app and AI dashboard",
    links: [
      { label: "Website", href: "https://la-carmanyola.vercel.app" },
      { label: "Backoffice demo", href: "https://la-carmanyola.vercel.app/panel" },
      { label: "Storybook", href: "https://la-carmanyola.vercel.app/storybook" },
      { label: "UI kit (PDF)", href: "/docs/la-carmanyola-ui-kit.pdf" },
      { label: "Case study", href: "https://github.com/MarcJuvanteny/LA_CARMANYOLA/blob/main/docs/cas-estudi.md" },
      { label: "GitHub", href: "https://github.com/MarcJuvanteny/LA_CARMANYOLA" },
    ],
    demo: { note: "Backoffice demo: the login page shows the demo account credentials." },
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
    ds: "Ticketing platform website, ticket management app and sales gateway",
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
    tag: "3Cat · video podcast",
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
    tag: "3Cat · drama podcast",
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
    ds: "Dept. of Culture podcast · two seasons",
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
    tag: "3Cat · series",
    year: "2025",
    ds: "Pre-production and archive research",
    role: "Pre-production",
    client: "3Cat",
    url: "https://www.3cat.cat/3cat/gran/",
  },
];
