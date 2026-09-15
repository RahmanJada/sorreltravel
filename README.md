# Sorrel Ashton — Travel Counsellor

A one-page, award-tier marketing site for Sorrel Ashton, an independent Travel
Counsellor, leading with **corporate / business travel** and a rich luxury-leisure
story. Built to elevate the editorial aesthetic of the Prestige reference site
(deep-green accent, Satoshi display type, italic serif accents, pill buttons).

**Concept:** _"A person, not a portal."_ — drawn straight from Sorrel's own
positioning (no call-centres, the same counsellor every time, impartial advice).

**Signature interaction:** an airport-style **split-flap departures board** in the
hero, cycling business hubs and leisure destinations.

**Scenes:** choreographed load curtain → hero (masked-line reveal + parallax +
split-flap) → trust bar → about → corporate services → stats → founder quote →
process → leisure → **experiences gallery (Sorrel's own photography)** →
testimonials (sample, clearly marked) → FAQ accordion → contact → footer CTA.

## Stack

- **Vite** + **React 18**
- **Framer Motion** (scroll reveals, animated counters, menu overlay)
- Plain CSS design system in `src/index.css` (no Tailwind)
- Fonts: Satoshi (Fontshare) + Instrument Serif (Google Fonts)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy to Vercel

Framework preset: **Vite**. Build command `npm run build`, output dir `dist`.
No environment variables required.

## Project structure

```
public/                brand assets + Sorrel's photography
  hero-city.png        treated hero background
  sorrel.jpg           profile photo · signature.jpg
  exp-*.jpg            experiences gallery (Crystal Serenity, pool deck, dining)
  tc-logo-*.svg        Travel Counsellors logos · bta-logo.png
src/
  App.jsx              page sections + hero, scroll progress, wiring
  index.css            full design system (tokens, grain, all components)
  components/
    Nav.jsx            fixed nav + full-screen menu overlay
    Loader.jsx         choreographed <1.4s load curtain
    SplitFlap.jsx      SIGNATURE — split-flap departures board
    Experiences.jsx    editorial photo gallery (swappable slots)
    Testimonials.jsx   sample quotes (replace before launch)
    FAQ.jsx            animated accordion
    Reveal.jsx         scroll-triggered reveal (reduced-motion safe)
    Counter.jsx        count-up-on-view number (reduced-motion safe)
    icons.jsx          line-icon set
content.md             source copy & positioning (reference)
assets/                original downloaded/provided source images
```

## Swapping imagery

Experiences tiles read from `public/exp-*.jpg`. Drop a replacement at the same
path (or edit the `src` in `src/components/Experiences.jsx`). If an image is
missing, the tile degrades to a labelled placeholder rather than breaking.

## Notes

- The enquiry form opens the visitor's email client (pre-addressed to Sorrel).
  To capture submissions server-side instead, wire it to a form endpoint
  (e.g. Formspree, or a Vercel serverless function).
- Copy is drawn from Sorrel's Travel Counsellors business profile and LinkedIn.
  Placeholder claims (awards, accreditations) reflect her own wording — confirm
  before publishing.
