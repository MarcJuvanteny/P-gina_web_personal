# Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. Dark, editorial portfolio scaffold — hero with a canvas particle→text effect, scroll-triggered fade-ins, and a lightweight EN/ES/CA i18n system (no URL segmentation, language lives in React context).

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/app` — routes: home (`/`), `/projects`, `/projects/[slug]`, `/other/audiovisual`, `/other/design`
- `src/components` — `Nav`, `Hero`, `ParticleText`, `LangSwitch`, `ProjectCarousel`, `FadeInSection`, `SkillsGrid`, `About`, `Contact`, `Footer`
- `src/lib/i18n` — `translations.ts` (EN/ES/CA dictionaries) + `LangContext.tsx` (`LangProvider` / `useLang`)
- `src/lib/data` — placeholder content for projects, "other side" (audiovisual/design), and skills

Design tokens (colors, fonts) live in `src/app/globals.css` under `@theme` (Tailwind v4's CSS-first config).

All project/case-study/portrait content is placeholder — swap it out in `src/lib/data/*` and the i18n dictionaries once real content is ready.
