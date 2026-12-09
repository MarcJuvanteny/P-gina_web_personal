# Juve — Marc Juvanteny · Portfolio

Next.js 16 (App Router) · React 19 (React Compiler lint) · TypeScript strict · CSS Modules · `next/font/local`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Structure

```
src/
  app/
    layout.tsx        # metadata, viewport, Ankish font (next/font/local)
    page.tsx          # composes the sections (Server Component)
    globals.css       # tokens, .wrap / .mono utilities, entrance animations
    fonts/Ankish.otf
  components/         # one folder per section: Component.tsx + Component.module.css
    Intro/            # pixel-mask greeting; adds body.ready to start every entrance
    Nav/              # turns black over light sections (scroll-driven, no per-frame loop)
    Hero/             # "JUVE" dithered dot field on canvas, cursor paint + scroll burst
    Story/            # Design. Build. Tell. (pinned) + PixelReveal mask + green About curtain
    Work/             # cards; PaintCanvas paints colour over B/W (runs only when on screen)
    Arkham/           # name list, floating cover, ProjectDetail dialog
    Contact/          # yes/no game + ContactModal
    SectionHead/ Footer/
  lib/
    content.ts        # all copy and project data, typed
    motion.ts         # smoothstep, reduced-motion, font loading helpers
    pointer.ts        # one shared passive pointer listener for all canvases
    useEscape.ts
```

Only interactive pieces are Client Components; everything else renders on the server and is prerendered as static HTML.

## Images

`public/img/` holds the optimised JPGs from the asset pack (max 1600 px). Each Work card needs a colour file plus a `-bw` twin (1200×627); the B/W effect uses the second file, not a CSS filter. Arkham covers declare their intrinsic size in `src/lib/content.ts`, so they show uncropped.

## Pending (from the brief)

- TrackFlow and La Carmanyola links; Cors illustrator name (`[name]`)
- CV PDF; CA / ES translations; Open Graph image (LinkedIn banner); Ankish web licence
