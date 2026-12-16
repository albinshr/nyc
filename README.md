# NYC Trip

Notes, a static website, and a shared time-booking API for a New York trip, December 31, 2026 through January 6, 2027.

Live site: <https://albinshr.github.io/nyc/>

## Files

- [Flights](flights.md): flight times, travelers, and cost.
- [Things I want to do](things-i-want-to-do.md): checklist for activities, food, and ideas.
- [Agent notes](AGENTS.md): rules for future edits.
- [Build tracker](TRACKING.md): workstreams, data contract, and verification steps.
- [Home](index.html), [Days](days.html), [Ideas](ideas.html), and [Book](booking.html): static site pages.
- `data.js`: structured trip data used by the site.
- `styles.css`, `css/`, and `js/`: shared styles, page styles, and page scripts.
- `api/`: Cloudflare Worker and KV backend for shared time-slot claims.
- `scripts/validate.mjs`: dependency-free validation used locally and in CI.

The website uses plain HTML, CSS, and JavaScript. The static pages have no framework, package dependencies, or build step. The booking API is the only backend; its dependencies live in `api/`.

## Booking board

The Book page lists fixed, flexible windows from `data.js`. Anyone with the link can claim, edit, or clear a slot. There are no accounts, and the last write wins. Use first names only; do not add sensitive details.

The Worker is deployed at `https://nyc-trip-booking.howmanyprompts.workers.dev`. When the site runs on localhost, the page first tries a local API at `http://localhost:8787`; if none is running, it uses the deployed Worker.

Slot ids appear in both `data.js` and `ALLOWED_SLOT_IDS` in `api/worker/index.js`. Validation fails if they drift apart.

## Verify

```sh
node --check data.js js/*.js api/worker/index.js
node scripts/validate.mjs
python3 -m http.server 8000
```

For the booking API:

```sh
cd api
npm ci
npm run dev
npm run deploy
```

`npm run deploy` requires Cloudflare access through the `cf` CLI.
