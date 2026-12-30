/* Home page — hero with a live countdown to midnight in New York,
   flight cards, cost summary, lodging note, side-trip decision
   modules, and ticket rows linking to Days and Ideas.
   Renders into #app with vanilla DOM only. Data is the global TRIP
   from data.js; every field is guarded so the page still renders
   if data.js is missing or incomplete. */
(() => {
  "use strict";

  const app = document.getElementById("app");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const reduceMotion = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Adds "in" to every .reveal block, staggered, after insertion.
  // With reduced motion the class lands immediately.
  function revealStagger() {
    if (!app.querySelectorAll) return;
    const nodes = app.querySelectorAll(".reveal");
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const delay = reduceMotion ? 0 : 30 + Math.min(i * 50, 250);
      setTimeout(() => node.classList.add("in"), delay);
    }
  }

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted",
      "Trip data is missing — data.js did not load."));
    return;
  }

  const T = TRIP;
  const dates = T.dates || {};
  const lodging = T.lodging || {};
  const flights = Array.isArray(T.flights) ? T.flights : [];
  const sideTrips = Array.isArray(T.sideTrips) ? T.sideTrips : [];

  function money(n) {
    if (typeof n !== "number" || isNaN(n)) return null;
    return "$" + n.toFixed(2);
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return null;
    }
  }

  // External link with a hostname label and an aria-hidden arrow,
  // so the new-tab cue does not rely on the arrow character alone.
  function externalLink(url) {
    const a = el("a", "ext-link", hostOf(url) || "Website");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    const arrow = el("span", null, " ↗");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);
    return a;
  }

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function fmtDate(iso) {
    if (!iso || typeof iso !== "string") return null;
    const parts = iso.split("-");
    if (parts.length < 3) return iso;
    const mi = parseInt(parts[1], 10) - 1;
    if (mi < 0 || mi > 11) return iso;
    return MONTHS[mi] + " " + parseInt(parts[2], 10) + ", " + parts[0];
  }

  // ---------- Hero ----------

  const hero = el("section", "home-hero reveal");

  const overlineBits = [];
  if (dates.label) overlineBits.push(dates.label);
  if (dates.nights) {
    overlineBits.push(dates.nights + (dates.nights === 1 ? " night" : " nights"));
  }
  if (overlineBits.length) {
    hero.appendChild(el("p", "home-overline", overlineBits.join(" · ")));
  }

  hero.appendChild(el("h1", null, T.title || "New York trip"));

  // Countdown to midnight in New York. Numbers and colons are separate
  // spans so they can be set tabular/mono; updated in place once a second.
  const target = dates.countdownTarget ? new Date(dates.countdownTarget) : null;
  if (target && !isNaN(target.getTime())) {
    const cd = el("p", "home-countdown");
    cd.setAttribute("role", "timer");
    const dNum = el("span", "cd-num", "0");
    const dUnit = el("span", "cd-unit", "d");
    const dGap = el("span", null, " ");
    const hNum = el("span", "cd-num", "00");
    const mNum = el("span", "cd-num", "00");
    const sNum = el("span", "cd-num", "00");
    cd.appendChild(dNum);
    cd.appendChild(dUnit);
    cd.appendChild(dGap);
    cd.appendChild(hNum);
    cd.appendChild(el("span", "cd-sep", ":"));
    cd.appendChild(mNum);
    cd.appendChild(el("span", "cd-sep", ":"));
    cd.appendChild(sNum);
    hero.appendChild(cd);

    const cdLabel = el("p", "home-countdown-label", "until midnight in New York");
    hero.appendChild(cdLabel);

    let timer = null;

    function tick() {
      const ms = target.getTime() - Date.now();
      if (ms <= 0) {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        cd.textContent = "Midnight in New York — happy New Year.";
        cd.setAttribute("aria-label", "It is now the new year in New York.");
        cdLabel.hidden = true;
        return;
      }
      const totalSec = Math.floor(ms / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      dNum.hidden = d === 0;
      dUnit.hidden = d === 0;
      dGap.hidden = d === 0;
      dNum.textContent = String(d);
      hNum.textContent = pad2(h);
      mNum.textContent = pad2(m);
      sNum.textContent = pad2(s);
      cd.setAttribute("aria-label",
        (d > 0 ? d + (d === 1 ? " day, " : " days, ") : "") +
        h + (h === 1 ? " hour, " : " hours, ") +
        m + (m === 1 ? " minute, " : " minutes, ") +
        s + (s === 1 ? " second" : " seconds") +
        " until midnight in New York");
    }

    tick();
    timer = setInterval(tick, 1000);
  }

  const metaBits = [];
  if (T.route) metaBits.push(T.route);
  if (lodging.name) {
    metaBits.push("Stay: " + lodging.name +
      (lodging.status === "confirmed" ? "" : " — not confirmed"));
  } else {
    metaBits.push("Stay: not confirmed");
  }
  hero.appendChild(el("p", "home-meta", metaBits.join(" · ")));

  app.appendChild(hero);

  // ---------- Ticket rows (navigation) ----------

  const nav = el("section", "home-section");
  const ticketRows = [
    {
      href: "days.html",
      index: "01",
      title: "Days",
      desc: "The day-by-day plan — times, stays, and checklists.",
    },
    {
      href: "ideas.html",
      index: "02",
      title: "Ideas",
      desc: "Everything we might do — the parking lot, not the plan.",
    },
    {
      href: "packing.html",
      index: "03",
      title: "Packing",
      desc: "One-bag winter list for the Able Carry Daily Plus (21L).",
    },
    {
      href: "booking.html",
      index: "04",
      title: "Book time",
      desc: "Open windows for people to claim time with Albin.",
    },
  ];
  ticketRows.forEach((row) => {
    const a = el("a", "ticket-row reveal");
    a.href = row.href;
    a.appendChild(el("span", "ticket-index", row.index));
    const body = el("span", "ticket-text");
    body.appendChild(el("span", "ticket-title", row.title));
    body.appendChild(el("span", "ticket-desc muted", row.desc));
    a.appendChild(body);
    const arrow = el("span", "link-arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);
    nav.appendChild(a);
  });
  app.appendChild(nav);

  // ---------- Flights ----------

  if (flights.length) {
    const flightSection = el("section", "home-section reveal");
    flightSection.appendChild(el("h2", null, "Flights"));

    flights.forEach((f) => {
      const card = el("article", "flight-card");

      const head = el("div", "flight-card-head");
      head.appendChild(el("span", "flight-number", f.number || "Flight"));
      const when = [f.day, fmtDate(f.dateISO)].filter(Boolean).join(" · ");
      if (when) head.appendChild(el("span", "flight-when muted", when));
      card.appendChild(head);

      // Prefer the airport code when the data spells out the city,
      // so the route line stays short: "SEA → EWR".
      function portOf(place) {
        if (!place) return "";
        const m = String(place).match(/\(([A-Z]{3})\)\s*$/);
        return m ? m[1] : String(place);
      }

      if (f.from || f.to) {
        card.appendChild(el("p", "flight-route",
          portOf(f.from) + " → " + portOf(f.to)));
      }

      const timeBits = [];
      if (f.depart || f.arrive) {
        timeBits.push((f.depart || "?") + " – " + (f.arrive || "?"));
      }
      if (f.duration) timeBits.push(f.duration);
      if (f.stops) timeBits.push(f.stops);
      if (timeBits.length) {
        card.appendChild(el("p", "flight-times", timeBits.join(" · ")));
      }

      if (f.className) {
        card.appendChild(el("p", "flight-class muted", f.className));
      }

      flightSection.appendChild(card);
    });

    if (T.confirmation) {
      flightSection.appendChild(el("p", "muted",
        "Confirmation " + T.confirmation));
    }

    app.appendChild(flightSection);
  }

  // ---------- Cost summary ----------

  const cost = T.cost || {};
  const totalStr = money(cost.total);
  const perStr = money(cost.perPerson);
  if (totalStr || perStr) {
    const costSection = el("section", "home-section reveal");
    costSection.appendChild(el("h2", null, "Cost"));

    const line = el("p", "home-cost-line");
    if (totalStr) {
      line.appendChild(el("span", "money", totalStr));
      line.appendChild(document.createTextNode(" total"));
    }
    if (cost.travelers) {
      line.appendChild(document.createTextNode(
        " for " + cost.travelers +
        (cost.travelers === 1 ? " traveler" : " travelers")));
    }
    costSection.appendChild(line);

    if (perStr) {
      const per = el("p", "muted");
      per.appendChild(el("span", "money", perStr));
      per.appendChild(document.createTextNode(" per person"));
      costSection.appendChild(per);
    }

    app.appendChild(costSection);
  }

  // ---------- Lodging note ----------

  const staySection = el("section", "home-section reveal");
  staySection.appendChild(el("h2", null, "Stay"));
  if (lodging.name) {
    let stayLine = lodging.name;
    if (lodging.status && lodging.status !== "confirmed") {
      stayLine += " — " + lodging.status;
    }
    staySection.appendChild(el("p", null, stayLine));
    staySection.appendChild(el("p", "muted",
      "Neighborhood: " + (lodging.area || "TBD")));
    if (lodging.note) {
      staySection.appendChild(el("p", "muted", lodging.note));
    }
  } else {
    staySection.appendChild(el("p", "muted", "Not confirmed"));
  }
  app.appendChild(staySection);

  // ---------- Side-trip decision modules ----------

  if (sideTrips.length) {
    const sideSection = el("section", "home-section reveal");
    sideSection.appendChild(el("h2", null, "Side trips"));
    sideSection.appendChild(el("p", "muted",
      "Options, not bookings — each one trades against time in the city."));

    const list = el("ul", "decision-list");
    sideTrips.forEach((trip) => {
      const item = el("li", "decision reveal");
      item.appendChild(el("h3", null, trip.title || "Side trip"));

      function decisionLine(label, value, className) {
        if (!value) return;
        const p = el("p", "decision-line " + className);
        p.appendChild(el("span", "decision-label", label));
        p.appendChild(document.createTextNode(" " + value));
        item.appendChild(p);
      }

      decisionLine("When it fits", trip.fit, "decision-fit");
      decisionLine("Getting there", trip.transport, "decision-transport");
      decisionLine("Tradeoff", trip.tradeoff, "decision-tradeoff");
      if (trip.note) {
        item.appendChild(el("p", "muted decision-note", trip.note));
      }
      if (trip.url) {
        const linkP = el("p", "decision-link");
        linkP.appendChild(externalLink(trip.url));
        item.appendChild(linkP);
      }
      list.appendChild(item);
    });

    sideSection.appendChild(list);
    app.appendChild(sideSection);
  }

  revealStagger();
})();
