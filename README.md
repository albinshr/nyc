# NYC Trip

Notes, a static website, a shared time-booking API for a New York trip, and a prioritized senior software engineering job list.

Live site: <https://albinshr.github.io/nyc/>

## Files

- [Flights](flights.md): flight times, travelers, and cost.
- [Things I want to do](things-i-want-to-do.md): checklist for activities, food, and ideas.
- [Agent notes](AGENTS.md): rules for future edits.
- [Build tracker](TRACKING.md): workstreams, data contract, and verification steps.
- [Home](index.html), [Days](days.html), [Ideas](ideas.html), [Pack](packing.html), [Book](booking.html), and [Jobs](jobs.html): static site pages.
- `data.js`: structured trip data used by the site.
- `jobs-data.js`: structured company targets, priority tiers, and application waves used by the Jobs page.
- `styles.css`, `css/`, and `js/`: shared styles, page styles, and page scripts.
- `api/`: Cloudflare Worker and KV backend for shared time-slot claims.
- `scripts/validate.mjs`: dependency-free validation used locally and in CI.

The website uses plain HTML, CSS, and JavaScript. The static pages have no framework, package dependencies, or build step. The booking API is the only backend; its dependencies live in `api/`.

## Booking board

The Book page lists fixed, flexible windows from `data.js`. Anyone with the link can claim, edit, or clear a slot. There are no accounts, and the last write wins. Use first names only; do not add sensitive details.

The Worker is deployed at `https://nyc-trip-booking.howmanyprompts.workers.dev`. When the site runs on localhost, the page first tries a local API at `http://localhost:8787`; if none is running, it uses the deployed Worker.

Slot ids appear in both `data.js` and `ALLOWED_SLOT_IDS` in `api/worker/index.js`. Validation fails if they drift apart.

## Jobs page

The Jobs page is a local application target list for a senior software engineer with 5 years of experience and Amazon SDE2/L5 scope. It groups the companies into three recommended application waves in January and February 2027. These are work-order recommendations, not deadlines. Experienced roles open and close continuously.

Each company has a priority tier, location note, reason to apply, official careers link, and a status selector. Statuses are stored only in this browser through localStorage. They are not shared through the booking API.

Roblox is a first-wave target because the user explicitly wants to apply and is open to US relocation. The page still warns that Roblox engineering roles are effectively San Mateo hybrid.

## Verify

```sh
for f in data.js jobs-data.js js/*.js api/worker/index.js; do node --check "$f" || exit 1; done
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
