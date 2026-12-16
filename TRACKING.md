# NYC site build tracker

## Scope

Build a small static trip website for December 31, 2026 through January 6, 2027. Use the Hong Kong trip site as the architectural model, but keep this version simpler: three pages, vanilla HTML/CSS/JavaScript, no dependencies, no framework, no build step.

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

## Workstreams

| Owner | Goal | Files | Acceptance check | Status |
| --- | --- | --- | --- | --- |
| Content agent | Turn confirmed facts and research into structured trip data | `data.js` | `node --check data.js`; no invented dates, prices, or confirmations | Active |
| Pages agent | Render Home, Days, and Ideas with accessible vanilla JavaScript | `index.html`, `days.html`, `ideas.html`, `js/home.js`, `js/days.js`, `js/ideas.js` | Pages render without external assets; checkboxes persist in localStorage | Active |
| Design agent | Implement the "night window" visual system and small motion | `styles.css`, `css/home.css`, `css/days.css`, `css/ideas.css` | Animations use transform/opacity, finish under 300 ms, and respect reduced motion | Active |
| CI agent | Validate the static site and deploy it with GitHub Pages | `.github/workflows/pages.yml`, `scripts/validate.mjs`, `.gitignore`, `robots.txt` | Workflow validates JavaScript, data shape, local links, and required files before deploy | Active |
| QA agent | Audit integration after the workstreams merge | All site files | No broken references, dead pages, missing labels, or unstyled primary UI | Pending |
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
  sideTrips: [
    // { id, title, fit, transport, tradeoff, note, url }
  ]
};
```

## Shared interface for pages and styles

Shared classes: `container`, `tabs`, `badge`, `muted`, `checklist`, `time`, `cards`, `card`, `table-wrap`, `money`, `reveal`.

Home classes: `home-hero`, `home-overline`, `home-countdown`, `home-meta`, `home-section`, `ticket-row`, `ticket-index`, `link-arrow`, `flight-card`, `decision-list`.

Days classes: `day-chips`, `day-chip`, `active`, `day-detail`, `day-head`, `day-progress`, `day-notes`, `day-must`, `day-choice`, `leaving`, `entering`.

Ideas classes: `idea-group`, `idea-row`, `idea-main`, `idea-title`, `idea-meta`, `idea-note`, `done`.

Checkbox keys use `nyc:check:{iso}:{index}` for day items and `nyc:idea:{id}` for ideas.

## Deployment

GitHub Pages is enabled at `https://albinshr.github.io/nyc/` with workflow deployment. Deploys must wait for the validation job to pass.

## Verification

Run before every commit that changes the site:

```sh
node --check data.js js/*.js
node scripts/validate.mjs
python3 -m http.server 8000
```

Manual browser check: Home, Days, and Ideas render; countdown updates; day switching animates; checkboxes persist; no console errors; layout works at mobile width.

## Open questions

- Matthew's neighborhood and whether the stay is confirmed.
- Whether "Shop Wrecked" means The Wrecking Club or another shop.
- Whether to prioritize Niagara, BAPS, or keep both optional.
