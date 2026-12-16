# Agent Notes

This repository contains Markdown planning notes and a small static website. Keep it small.

## Editing rules

- Use plain HTML, CSS, and JavaScript. Do not add frameworks, package dependencies, or build tooling unless the user asks.
- Keep flight details in `flights.md` and mirror confirmed facts in `data.js`.
- Keep activities and food ideas in `things-i-want-to-do.md` and mirror curated items in `data.js`.
- Use `- [ ]` for open items and `- [x]` for done items in Markdown.
- Do not invent travel preferences, prices, dates, or confirmation details. Use `null` for unknown values in `data.js`.
- Update `README.md` when adding another top-level file.
- Update `TRACKING.md` when workstream status or ownership changes.

## Site architecture

The site follows the Hong Kong trip pattern with fewer moving parts:

- `index.html`, `days.html`, and `ideas.html` are thin page shells.
- `data.js` is the only structured trip data file.
- `js/home.js`, `js/days.js`, and `js/ideas.js` render into `<main id="app">` with `createElement` and `textContent`. Never inject trip data with `innerHTML`.
- `styles.css` holds shared tokens and components. Page-specific CSS lives in `css/home.css`, `css/days.css`, and `css/ideas.css`.
- Keep the site dependency-free. Do not add Leaflet, sync services, payment splitting, or per-leg color machinery.
- Animations should be small, use transform or opacity, finish within 300 ms, and respect `prefers-reduced-motion`.

## Verification

Before committing site changes, run:

```sh
node --check data.js js/*.js
node scripts/validate.mjs
```

For visual changes, also run `python3 -m http.server 8000` and inspect the site in a browser when possible.
