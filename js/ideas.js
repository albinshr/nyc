/* Ideas page — the parking lot: everything we might do, grouped by
   bucket in a fixed order (must, want, food, maybe). Row state
   persists in localStorage (nyc:idea:{id}). Every field is guarded
   so the page still renders if data.js is missing or incomplete. */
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

  function revealStagger() {
    if (!app.querySelectorAll) return;
    const nodes = app.querySelectorAll(".reveal");
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const delay = reduceMotion ? 0 : 30 + Math.min(i * 50, 250);
      setTimeout(() => node.classList.add("in"), delay);
    }
  }

  function storeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function storeSet(key, value) {
    try {
      if (value == null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) {
      // Not persisted, but the checkbox still works this session.
    }
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return null;
    }
  }

  const head = el("header");
  head.appendChild(el("h1", null, "Ideas"));
  head.appendChild(el("p", "muted",
    "The parking lot — everything we might do or eat, " +
    "not the committed schedule. The committed plan lives in Days."));
  app.appendChild(head);

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted",
      "Trip data is missing — data.js did not load."));
    return;
  }

  const ideas = Array.isArray(TRIP.ideas) ? TRIP.ideas : [];

  if (!ideas.length) {
    app.appendChild(el("p", "muted",
      "No ideas yet — they are still being collected."));
    return;
  }

  const BUCKETS = [
    { key: "must", label: "Must do" },
    { key: "want", label: "Want to do" },
    { key: "food", label: "Food and drink" },
    { key: "maybe", label: "Maybe" },
  ];

  const groups = new Map();
  ideas.forEach((idea) => {
    const key = idea.bucket || "maybe";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(idea);
  });

  // Fixed bucket order first; any unknown bucket trails behind
  // under its raw name so data never silently disappears.
  const orderedKeys = BUCKETS.map((b) => b.key);
  const extraKeys = Array.from(groups.keys())
    .filter((k) => orderedKeys.indexOf(k) === -1);
  const allKeys = orderedKeys.concat(extraKeys);

  function bucketLabel(key) {
    const found = BUCKETS.filter((b) => b.key === key)[0];
    if (found) return found.label;
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  allKeys.forEach((key) => {
    const list = groups.get(key);
    if (!list || !list.length) return;

    const section = el("section", "idea-group reveal");
    section.appendChild(el("h2", null, bucketLabel(key)));

    const ul = el("ul");
    list.forEach((idea) => {
      const row = el("li", "idea-row");
      const storageKey = "nyc:idea:" + idea.id;

      const label = el("label", "idea-check");
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = storeGet(storageKey) === "1";
      row.classList.toggle("done", cb.checked);
      cb.addEventListener("change", () => {
        storeSet(storageKey, cb.checked ? "1" : null);
        row.classList.toggle("done", cb.checked);
      });
      label.appendChild(cb);

      const main = el("span", "idea-main");
      main.appendChild(el("span", "idea-title", idea.title || "Idea"));

      const metaBits = [];
      if (idea.area) metaBits.push(idea.area);
      const meta = el("span", "idea-meta");
      if (metaBits.length) {
        meta.appendChild(document.createTextNode(metaBits.join(" · ")));
      }
      if (idea.reservation) {
        if (metaBits.length) meta.appendChild(document.createTextNode(" "));
        meta.appendChild(el("span", "badge", "reservation"));
      }
      if (metaBits.length || idea.reservation) main.appendChild(meta);

      if (idea.note) {
        main.appendChild(el("span", "idea-note", idea.note));
      }

      label.appendChild(main);
      row.appendChild(label);

      // The link sits outside the label so following it never
      // toggles the checkbox.
      if (idea.url) {
        const a = el("a", "idea-link", hostOf(idea.url) || "Website");
        a.href = idea.url;
        a.target = "_blank";
        a.rel = "noopener";
        const arrow = el("span", null, " ↗");
        arrow.setAttribute("aria-hidden", "true");
        a.appendChild(arrow);
        row.appendChild(a);
      }

      ul.appendChild(row);
    });

    section.appendChild(ul);
    app.appendChild(section);
  });

  revealStagger();
})();
