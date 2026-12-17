# Trash Timeline

An interactive, scroll-driven decomposition timeline: **how long does a piece of trash "live" after you throw it away?** From a banana peel (2–4 weeks) to a glass bottle (1,000,000 years).

## What's included

- **Hero** with a spinning "orbit" cycling through three materials (banana → plastic → glass). Pause/resume button with `aria-pressed`.
- **Scroll-driven timeline** of 6 materials: a sticky stage with a logarithmic ruler, a needle that moves smoothly, and an active card that changes as you scroll.
- **Material comparison (bonus mode):** two material pickers, a swap button, a "×N" ratio, a Greek sentence, "if it lasted 1 second…", a comparison axis with A/B markers, and an `aria-live` announcement for screen readers.
- **Bars for all materials** on the same logarithmic scale, highlighting the two selected ones.
- **Copy link** button (with a fallback if clipboard access is denied), reveal animations, a `noscript` message, and full respect for `prefers-reduced-motion`.

## Web Site
https://trash-timeline.vercel.app/

## Running it

No installation or build needed:

```bash
cd trash-timeline
python -m http.server 8000
```

then open <http://localhost:8000>. Any static server works (e.g. `npx serve`). Double-clicking `index.html` also works, but a local server is closer to the real environment.

## Structure

```
trash-timeline/
├── index.html          # markup, SVG icon sprite, OG/meta
├── styles.css          # design tokens, layout, animations, responsive
├── app.js              # data, hero, scroll timeline, comparison, share
├── assets/fonts/       # Manrope + Roboto Condensed (woff2, local)
└── README.md
```

## Data & methodology

| Material | Indicative range | Value used |
| --- | --- | --- |
| Banana peel | 2–4 weeks | 14 days |
| Paper bag | 1–2 months | 30 days |
| Cigarette butt | 10–15 years | 10 years |
| Aluminium can | 200–500 years | 200 years |
| Plastic bottle | 450 years | 450 years |
| Glass bottle | 1,000,000 years | 1,000,000 years |

- These times are **indicative estimates** from the relevant literature (NOAA Marine Debris Program, UNEP, US EPA), not precise measurements. They depend on moisture, oxygen, temperature, sunlight, and microorganisms.
- Comparisons use the **lowest value** in each range (a conservative estimate). If plastic lasts up to 450 years, the real gap is even larger.
- "1,000,000 years" for glass describes an **order of magnitude**: glass doesn't biodegrade — it shatters and erodes extremely slowly.
- The timeline, comparison axis, and bars use a **logarithmic scale** (7 days → 1,600,000 years, with a little headroom above 1,000,000): every equal distance corresponds to a tenfold increase in time.

## Compatibility

Modern browsers (Chrome, Edge, Firefox, Safari). It uses modern CSS features such as `@property`, `svh`, `color-mix`, `overflow-x: clip`, and `text-wrap: pretty`; where they aren't supported, the page simply loses a decorative detail and remains fully functional.

## Sources & credits

- Indicative content sources: [NOAA Marine Debris Program](https://marinedebris.noaa.gov/), [UNEP](https://www.unep.org/), [US EPA — Trash-Free Waters](https://www.epa.gov/trash-free-waters).
- Fonts: **Manrope** and **Roboto Condensed** (SIL Open Font License), as local `woff2` files (Greek + Latin subsets).
- Icons: hand-made inline SVG sprite inside `index.html`.

Contact with author: eliasadam12@outlook.com
