# Nigella BD — কালোজিরা

Offline bilingual (English / বাংলা) guide to nigella — kalojira (*Nigella sativa*) — in Bangladesh. Not cumin, not onion seed: the black seed of panch phoron.

**Live site:** https://fahad3235.github.io/nigella-bd/
**Repository:** https://github.com/fahad3235/nigella-bd

## Problem

Kalojira is bought, sold, sown and pressed for oil across Bangladesh, yet it is constantly confused with cumin (by name) and onion seed (by looks), and oil labels quote thymoquinone figures that vary wildly. Growers also lack a quick, honest reference for trial-based seed rates and yields. Nigella BD puts source-labelled facts, planners and quality checks in one offline page.

## Features

- **Guide** — 8 source-labelled facts (plant identity, panch phoron, BD rabi districts, BARI Kalozira-1, trial yields, seed rate/spacing, oil chemistry, Satkhira salinity lines), each in English and Bangla with its source.
- **Types & look-alikes** — 7 cards (BARI Kalozira-1, Faridpur local, Natore local, imported seed, kalojira oil, onion seed, cumin) with EN/বাংলা search, group filter and favourites.
- **Planner** — kitchen helper (dish × servings → tsp/gram band), **panch phoron mixer** (total grams → equal parts of the five spices), and a field planner (decimal → seed at 8–12 kg/ha trial rates, yield band 0.8–1.18 t/ha, value at your price). Outputs are labelled estimates.
- **Quality** — 6 buying/storage checks (colour, crush-and-smell, shape, foreign matter, moisture, oil labels).
- **Pantry log** — buy/harvest/sell entries (seed/powder/oil) in `localStorage`, future dates rejected, running totals.
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- **Data** — JSON export, strict-validated import, and type-to-confirm erase.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, responsive at 390px.

## Stack

Plain HTML/CSS/JavaScript, no dependencies, no build step. Core logic (`js/core.js`) is a UMD module shared by the page and the Node tests.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/nigella-bd.git
cd nigella-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets. All data stays in the browser's `localStorage`.

## Testing

```bash
node tests/run-tests.js   # unit tests for core logic
node tests/smoke.mjs      # headless-Chromium smoke tests (1280px + 390px)
```

See `TEST_RESULTS.md` for the recorded results of this release.

## Deployment

Static site; deployed on GitHub Pages from the `main` branch root. Any static host works.

## Limitations

- Facts are a curated snapshot with sources and dates; reported national area figures for kalojira vary widely between papers and are flagged as such in the app.
- Planner outputs are estimates from trial bands, not guarantees; kitchen gram bands assume ~2.5 g per teaspoon of seed.
- No medical claims are made about kalojira or its oil; thymoquinone figures describe label/chemistry variation only.
- Log data is per-browser; use export/import to move it.

## Status

PUBLISHED_AND_VERIFIED — MUSE Project Factory Ω run #715 (2026-12-22). MIT-style reuse: facts belong to their cited sources.
