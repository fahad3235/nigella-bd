# Test results — nigella-bd (run #715, 2026-12-22)

Run locally before publishing; real output, not invented.

## Unit tests — `node tests/run-tests.js`

37/37 passed. Covers: 8 bilingual sourced facts, 7 types with valid groups,
6 quality cards, 8 quiz questions (4 options each, EN+BN), kitchen calculator
(valid + rejection of 0/201/unknown dish/NaN), panch phoron mixer (100 g →
5 × 20 g, rejection of 0/NaN), field planner (100 decimal → 0.4047 ha,
324 kg @ 0.8 t/ha, 478 kg @ 1.18 t/ha, value math, rejection of 0 land /
negative price), pantry-log validation (future date, impossible date, bad
kind/form, zero grams), totals, strict import validation (wrong app, bad
favourite, bad best, future log entry), Bengali digit conversion.

## Smoke tests — `node tests/smoke.mjs`

44/44 passed in headless Chromium at 1280px and 390px: title, 7 tabs,
8 fact cards, কালোজিরা visible, no horizontal overflow, 7 type cards,
search (onion → 1 card) and empty state, kitchen/panch/field calculators,
kitchen validation error, 6 quality cards, empty log, log add + localStorage
persistence, quiz options + feedback, Bangla toggle, data view,
0 page errors, 0 network requests (fully offline).
