# Agent Notes

This repository contains Markdown planning notes, a static trip website, and a small Cloudflare booking API. Keep it small.

## Editing rules

- Use plain HTML, CSS, and JavaScript for the site. Do not add frontend frameworks, package dependencies, or build tooling unless the user asks.
- Backend dependencies are limited to `api/` because the user approved a Cloudflare Worker backend.
- Keep flight details in `flights.md` and mirror confirmed facts in `data.js`.
- Keep activities and food ideas in `things-i-want-to-do.md` and mirror curated items in `data.js`.
- Use `- [ ]` for open items and `- [x]` for done items in Markdown.
- Do not invent travel preferences, prices, dates, or confirmation details. Use `null` for unknown values in `data.js`.
- Update `README.md` when adding another top-level file.
- Update `TRACKING.md` when workstream status or ownership changes.

## Site architecture

The site follows the Hong Kong trip pattern with fewer moving parts:

- `index.html`, `days.html`, `ideas.html`, `booking.html`, and `jobs.html` are thin page shells.
- `data.js` is the only structured trip data file. Job-search data is separate in `jobs-data.js` because it is not trip data.
- `js/home.js`, `js/days.js`, `js/ideas.js`, `js/booking.js`, and `js/jobs.js` render into `<main id="app">` with `createElement` and `textContent`. Never inject trip data, job data, or booking claims with `innerHTML`.
- `js/movable.js` is the shared local drag-and-keyboard reorder helper.
- `styles.css` holds shared tokens and components. Page-specific CSS lives in `css/home.css`, `css/days.css`, `css/ideas.css`, `css/booking.css`, and `css/jobs.css`.
- Keep the static frontend dependency-free. Do not add Leaflet, sync services, payment splitting, or per-leg color machinery.
- Animations should be small, use transform or opacity, finish within 300 ms, and respect `prefers-reduced-motion`.

## Booking API

`api/` contains a Cloudflare Worker backed by KV. It serves the shared booking board at `https://nyc-trip-booking.howmanyprompts.workers.dev`.

- Slot definitions live in `data.js` under `TRIP.booking.slots`.
- Allowed slot ids also live in `ALLOWED_SLOT_IDS` in `api/worker/index.js`. Update both together; `node scripts/validate.mjs` checks that they match.
- The board is public wiki-style editing. There are no accounts. Do not add sensitive information to test claims.
- Clean up test claims after verification.
- Run API commands from `api/`: `npm run dev`, `npm run build`, and `npm run deploy`.
- The local API runs on `http://localhost:8787`. A localhost copy of the site uses it when available and falls back to the deployed Worker otherwise.

## Verification

Before committing site changes, run:

```sh
for f in data.js jobs-data.js js/*.js api/worker/index.js; do node --check "$f" || exit 1; done
node scripts/validate.mjs
```

For visual changes, also run `python3 -m http.server 8000` and inspect the site in a browser when possible.
