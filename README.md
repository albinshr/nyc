# NYC Trip

Notes and a small static website for a New York trip, December 31, 2026 through January 6, 2027.

Live site: <https://albinshr.github.io/nyc/>

## Files

- [Flights](flights.md): flight times, travelers, and cost.
- [Things I want to do](things-i-want-to-do.md): checklist for activities, food, and ideas.
- [Agent notes](AGENTS.md): rules for future edits.
- [Build tracker](TRACKING.md): workstreams, data contract, and verification steps.
- [Home](index.html), [Days](days.html), and [Ideas](ideas.html): static site pages.
- `data.js`: structured trip data used by the site.
- `styles.css`, `css/`, and `js/`: shared styles, page styles, and page scripts.
- `scripts/validate.mjs`: dependency-free validation used locally and in CI.

The website uses plain HTML, CSS, and JavaScript. There is no framework or build step.

## Verify

```sh
node --check data.js js/*.js
node scripts/validate.mjs
python3 -m http.server 8000
```
