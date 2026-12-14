# Changelog — BetterSantoTomas.org

## [1.0.6] - 2026-12-14
- Wired direct per-project DPWH record URLs (`dpwh.gov.ph/dpwh/search/node/...`, including direct Contract IDs `24AI0066` and `23AI0199`) into all 10 projects across `data/dpwh-projects.json`, `assets/js/transparency-dashboard.js` map popups, and `budget/index.html` project cards.

## [1.0.5] - 2026-12-14
- Added status-coded teardrop Leaflet map pins, status badges (`Completed`, `Ongoing`, `Not Yet Started`, `Verify on DPWH`), and a bottom-right floating Status Legend to the DPWH Infrastructure explorer (`assets/js/transparency-dashboard.js`, `data/dpwh-projects.json`, `budget/index.html`, `assets/css/ui-enhancements.css`), incorporating verified DPWH Contracts `24AI0066` and `23AI0199`.

## [1.0.4] - 2026-12-14
- Expanded the DPWH Pangasinan 3rd DEO infrastructure explorer in `assets/js/transparency-dashboard.js`, `data/dpwh-projects.json`, `index.html`, and `budget/index.html` from 4 corridors to 10 barangay-wide corridors (4 Roadways, 3 Buildings, 3 Flood Control) covering all 10 official barangays of Santo Tomas with scrollable list UI in `assets/css/ui-enhancements.css`.

## [1.0.3] - 2026-12-14
- Point-in-polygon verified all 30 GIS pins in `data/santotomas-gis.json`, all barangay destinations in `data/santotomas-barangays-map.json`, and all 4 DPWH corridors in `assets/js/transparency-dashboard.js` so zero markers fall outside the official Santo Tomas municipal boundary.

## [1.0.2] - 2026-12-14
- Replaced schematic barangay rectangles in `data/santotomas-barangays-map.json` with 10 barangay polygons clipped directly to the official 62-vertex OpenStreetMap municipal boundary silhouette of Santo Tomas, Pangasinan using verified OSM/PhilAtlas barangay coordinates, synced coordinates in `data/santotomas-gis.json`, and improved SVG label legibility in `assets/css/ui-enhancements.css`.

## [1.0.1] - 2026-12-13
- Fixed 12 UI/UX & accessibility QA issues in atomic commits: `.about-fact-pill` radius distortion, interactive `.td-pill` vs static `.entity-chip` affordance, 44×44px mobile touch targets, WCAG AA `.lang-btn` contrast, sequential footer heading hierarchy (`h2.footer-heading`), tablet 2-column grid reflow, mobile `.main-nav.active` dynamic viewport scroll bounds, Law of Proximity form spacing, sibling card vertical symmetry, Business Tax Estimator `₱` currency prefix + formatted preview, explicit verb-object CTA microcopy, and CSS line-clamp/overflow-wrap guards.

## [1.0.0] - 2026-12-13
- Initialized BetterSantoTomas.org civic portal for the Municipality of Santo Tomas, Pangasinan (PSGC 0105540000, ZIP 2426) across 31 atomic sub-phases (Phase 0.1 – Phase 7.4).
- Created original Corn Festival & agricultural heritage geometric emblem, wordmarks, and multi-resolution favicons.
- Populated 100% verified datasets from PSA 2024 POPCEN, BLGF CY 2024 SRE, COMELEC May 12, 2025, PhilHealth CY 2026, DepEd SDO Pangasinan II, and Pangasinan Sangguniang Panlalawigan records.
- Configured trilingual EN/FIL/ILO i18n, Ctrl+K global search, Leaflet GIS directory with official OSM boundary polygon, Vercel static build + CSP headers, and Service Worker `bettersantotomas-v1`.
