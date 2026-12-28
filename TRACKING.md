# NYC site build tracker

## Scope

Build a static trip website for December 31, 2026 through January 6, 2027. Use the Hong Kong trip site as the architectural model, but keep this version simpler: vanilla HTML/CSS/JavaScript, no frontend dependencies, no framework, and no frontend build step. The booking board adds one Cloudflare Worker backed by KV.

The repository and published site are public. The user approved public trip content and public repository visibility so GitHub Pages can deploy on the current plan. Confirmation numbers remain sensitive in practice; do not add more of them than the user supplied.

## Locked facts

- Flights: UA1900 SEA to EWR on Thursday, December 31, 2026, 6:00 AM to 2:18 PM. UA1330 EWR to SEA on Wednesday, January 6, 2027, 7:45 AM to 11:06 AM.
- Confirmation: M9FTJJ.
- Cost: $303.05 per traveler, $606.10 total.
- Lodging: Matthew's place is likely but not confirmed. Neighborhood unknown.
- Primary goal: be in New York for New Year's Eve.
- Side trips: BAPS Akshardham and Niagara Falls are options, not fixed bookings.

## Planning decisions

- A Times Square ball-drop pen is unrealistic after a 2:18 PM arrival. Treat midnight in New York as the goal, not entry to the official viewing pen.
- Brooklyn Flea does not run during the trip. Use Chelsea Flea or Artists & Fleas as substitutes.
- Niagara is not a practical land day trip. It fits only as a long flight-based day trip or an overnight. Winter boat attractions are closed.
- BAPS is easiest on Monday, January 4, when timed entry is generally not required. It conflicts with a January 4-5 Niagara overnight.
- The city plan stays primary. BAPS and Niagara appear as decision modules with tradeoffs.
- Wingate Park is the calisthenics stop with Everett and Sam. Day and time stay flexible.
- Booking uses fixed, flexible windows. Anyone with the link can edit the board, there are no accounts, and the last write wins. The UI warns visitors to use first names and avoid sensitive details.
- Slot ids are whitelisted in the Worker so public writes cannot create arbitrary KV keys.
- Planner, ideas, booking order, and job status changes are local browser state. Shared booking claims stay in the Worker.
- The visual system is a quiet light theme with dense but readable rows. Drag is available, but explicit controls must also work.
- Job application waves are recommended work order, not deadlines. Senior roles open and close continuously.

## Workstreams

| Owner | Goal | Files | Acceptance check | Status |
| --- | --- | --- | --- | --- |
| Content agent | Turn confirmed facts and research into structured trip data | `data.js` | `node --check data.js`; no invented dates, prices, or confirmations | Done |
| Pages agent | Render Home, Days, Ideas, Book, and Jobs with accessible vanilla JavaScript | `index.html`, `days.html`, `ideas.html`, `booking.html`, `jobs.html`, `js/home.js`, `js/days.js`, `js/ideas.js`, `js/booking.js`, `js/jobs.js`, `js/movable.js` | Pages render without external assets; local state persists; explicit controls work without drag | Done |
| Design agent | Implement the quiet light visual system and small motion | `styles.css`, `css/home.css`, `css/days.css`, `css/ideas.css`, `css/booking.css`, `css/jobs.css` | Animations use transform/opacity, finish under 300 ms, respect reduced motion, and stay readable at mobile widths | Done |
| CI agent | Validate the static site and deploy it with GitHub Pages | `.github/workflows/pages.yml`, `scripts/validate.mjs`, `.gitignore`, `robots.txt` | Workflow validates JavaScript, data shape, local links, and required files before deploy | Done |
| QA agent | Audit integration after the workstreams merge | All site files | No broken references, dead pages, missing labels, or unstyled primary UI | Done |
| Booking backend | Serve shared slot claims through Cloudflare Worker and KV | `api/` | Health, read, write, delete, CORS, and slot-id validation pass locally and in production | Done |
| Booking UI | Render and edit the shared slot board | `booking.html`, `js/booking.js`, `css/booking.css`, `data.js` | Claim, edit, clear, empty, offline, 320 px, and 390 px states pass with no console errors | Done |
| Jobs research | Build a prioritized senior software engineering target list | `jobs-data.js` | Companies include priority, wave, location note, reason, and official HTTPS careers link; Roblox is included with relocation caveat | Done |
| Jobs UI | Render filters, search, wave groups, careers links, and local application status | `jobs.html`, `js/jobs.js`, `css/jobs.css` | Every row renders, filters and search work, statuses persist, no console errors, mobile layout has no horizontal overflow | Done |
| Parent agent | Coordinate scope, resolve conflicts, commit, push, and update this tracker | `README.md`, `AGENTS.md`, `TRACKING.md`, Markdown notes | Small atomic commits on `main`; continuous pushes to `origin/main` | Active |

## Data contract

`data.js` defines one global `TRIP` object. Use `null` for unknown values. Never invent missing facts.

```js
const TRIP = {
  title: "New York — New Year's Trip",
  dates: {
    startISO: "2026-12-31",
    endISO: "2027-01-06",
    label: "Dec 31 — Jan 6",
    nights: 6,
    countdownTarget: "2027-01-01T00:00:00-05:00"
  },
  route: "SEA → EWR → SEA",
  confirmation: "M9FTJJ",
  lodging: { name: "Matthew's place", status: "likely", area: null, note: "Not confirmed" },
  flights: [
    // { id, number, dateISO, day, from, to, depart, arrive, duration, className }
  ],
  cost: { perPerson: 303.05, travelers: 2, total: 606.1, currency: "USD" },
  days: [
    // { iso, date, day, base, stay, theme, notes, checklist: [{ t, task, must, choice }] }
  ],
  ideas: [
    // { id, title, area, bucket, note, url, reservation }
  ],
  booking: {
    apiBase: "https://nyc-trip-booking.howmanyprompts.workers.dev",
    timezone: "New York time",
    slots: [
      // { id, date, day, time, area }
    ]
  },
  sideTrips: [
    // { id, title, fit, transport, tradeoff, note, url }
  ]
};
```

## Jobs data contract

`jobs-data.js` defines one global `JOB_TARGETS` object. It is separate from trip data because job searching is not trip content. Company wave values must be `wave1`, `wave2`, or `wave3`; `prepare` is strategy only.

```js
const JOB_TARGETS = {
  updated: "Dec 28, 2026",
  audience: "Senior software engineer, 5 years of experience, Amazon SDE2/L5",
  note: "Experienced roles are rolling...",
  waves: [
    // { id, label, window, note }
  ],
  companies: [
    // { id, name, priority: "P0" | "P1" | "P2", wave, field, location, why, url }
  ]
};
```

## Shared interface for pages and styles

Shared classes: `container`, `tabs`, `badge`, `muted`, `checklist`, `time`, `cards`, `card`, `table-wrap`, `money`, `reveal`.

Home classes: `home-hero`, `home-overline`, `home-countdown`, `home-meta`, `home-section`, `ticket-row`, `ticket-index`, `link-arrow`, `flight-card`, `decision-list`.

Days classes: `day-chips`, `day-chip`, `active`, `day-detail`, `day-head`, `day-progress`, `day-notes`, `day-must`, `day-choice`, `leaving`, `entering`.

Ideas classes: `idea-group`, `idea-row`, `idea-main`, `idea-title`, `idea-meta`, `idea-note`, `done`.

Booking classes: `booking-warning`, `booking-tools`, `booking-status`, `booking-list`, `booking-slot`, `booking-slot-head`, `booking-title-wrap`, `booking-area`, `booking-meta`, `booking-time`, `booking-claimed`, `booking-person`, `booking-note`, `booking-form`, `booking-field`, `booking-actions`, `booking-open-actions`, `booking-button`.

Jobs classes: `jobs-strategy`, `jobs-wave-grid`, `jobs-wave-card`, `jobs-legend`, `jobs-tools`, `jobs-search`, `jobs-filters`, `jobs-summary`, `jobs-group`, `jobs-list`, `job-row`, `job-main`, `job-meta`, `job-why`, `job-actions`, `job-status`, `job-link`.

Checkbox keys use `nyc:check:{iso}:{index}` for day items and `nyc:idea:{id}` for ideas. Planner state uses `nyc:planner:v1`, idea order uses `nyc:ideas-board:v1`, booking order uses `nyc:booking-order:v1`, and job statuses use `nyc:job-status:{id}`. Booking claims live in the Worker KV namespace, not localStorage.

## Deployment

GitHub Pages serves `https://albinshr.github.io/nyc/` through the workflow in `.github/workflows/pages.yml`. Deploys must wait for validation to pass.

The booking Worker deploys separately:

```sh
cd api
npm ci
npm run deploy
```

Production Worker: `https://nyc-trip-booking.howmanyprompts.workers.dev`.
KV binding: `BOOKINGS`.
KV namespace: `nyc-trip-booking-bookings` (`a03c387c0d9e478e9e880144c628e45b`).

## Verification

Run before every commit that changes the site or API:

```sh
for f in data.js jobs-data.js js/*.js api/worker/index.js; do node --check "$f" || exit 1; done
node scripts/validate.mjs
python3 -m http.server 8000
```

Manual browser check: Home, Days, Ideas, Book, and Jobs render; countdown updates; planner add, move, drag, and keyboard controls work; checkboxes persist; booking claim/edit/clear works; job search, filters, links, and statuses work; empty and offline states render; no console errors; layout works at 320 px and 390 px.

Production API check: health passes; unknown slot ids return 400; write, read, delete, and post-delete read pass; preflight allows `https://albinshr.github.io` and omits an allow-origin header for foreign origins. Delete test claims afterward.

## Open questions

- Matthew's neighborhood and whether the stay is confirmed.
- Whether "Shop Wrecked" means The Wrecking Club or another shop.
- Whether to prioritize Niagara, BAPS, or keep both optional.
