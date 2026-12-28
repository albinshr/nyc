/* Ideas page — the parking lot, grouped by priority. Drag cards to
   reorder them or move them between groups. The arrangement is local
   to this browser; data.js stays the shared source of truth. */
(() => {
  "use strict";

  const app = document.getElementById("app");
  const ORDER_KEY = "nyc:ideas-board:v1";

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
      // Checkbox state still works for this session if storage is unavailable.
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
    "Drag ideas to rank or regroup them. The order stays in this browser."));
  app.appendChild(head);

  const status = el("p", "planner-status");
  status.hidden = true;
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  app.appendChild(status);

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted",
      "Trip data is missing. data.js did not load."));
    return;
  }

  const ideas = Array.isArray(TRIP.ideas) ? TRIP.ideas : [];

  if (!ideas.length) {
    app.appendChild(el("p", "muted",
      "No ideas yet. They are still being collected."));
    return;
  }

  const BUCKETS = [
    { key: "must", label: "Must do" },
    { key: "want", label: "Want to do" },
    { key: "food", label: "Food and drink" },
    { key: "maybe", label: "Maybe" },
  ];

  const knownKeys = BUCKETS.map((bucket) => bucket.key);
  const ideaById = new Map();
  ideas.forEach((idea, index) => {
    ideaById.set(idea.id || "idea-" + index, idea);
  });

  function seedBoard() {
    const boardState = {};
    knownKeys.forEach((key) => { boardState[key] = []; });
    ideas.forEach((idea, index) => {
      const id = idea.id || "idea-" + index;
      const key = idea.bucket || "maybe";
      if (!boardState[key]) boardState[key] = [];
      boardState[key].push(id);
    });
    return boardState;
  }

  function loadBoard() {
    const fallback = seedBoard();
    const raw = storeGet(ORDER_KEY);
    if (!raw) return fallback;

    let stored;
    try {
      stored = JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) return fallback;

    const boardState = {};
    const seen = new Set();
    Object.keys(stored).forEach((key) => {
      if (!Array.isArray(stored[key])) return;
      boardState[key] = stored[key].filter((id) => {
        if (!ideaById.has(id) || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
    });

    ideas.forEach((idea, index) => {
      const id = idea.id || "idea-" + index;
      if (seen.has(id)) return;
      const key = idea.bucket || "maybe";
      if (!boardState[key]) boardState[key] = [];
      boardState[key].push(id);
    });

    knownKeys.forEach((key) => {
      if (!boardState[key]) boardState[key] = [];
    });
    return boardState;
  }

  let boardState = loadBoard();

  function saveBoard() {
    storeSet(ORDER_KEY, JSON.stringify(boardState));
  }

  function bucketLabel(key) {
    const found = BUCKETS.filter((bucket) => bucket.key === key)[0];
    if (found) return found.label;
    return key.charAt(0).toUpperCase() + key.slice(1);
  }

  function orderedKeys() {
    const extras = Object.keys(boardState)
      .filter((key) => knownKeys.indexOf(key) === -1)
      .sort();
    return knownKeys.concat(extras);
  }

  function announce(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  const sectionsRoot = el("div", "ideas-board");
  app.appendChild(sectionsRoot);

  function renderIdea(id) {
    const idea = ideaById.get(id);
    if (!idea) return document.createDocumentFragment();

    const row = el("li", "idea-row");
    row.setAttribute("data-move-id", id);
    const storageKey = "nyc:idea:" + id;
    const title = idea.title || "Idea";

    const handle = el("button", "move-handle", "⋮⋮");
    handle.type = "button";
    handle.setAttribute("aria-label", "Move " + title);
    handle.title = "Drag, or use arrow keys";
    row.appendChild(handle);

    const check = el("input");
    check.type = "checkbox";
    check.checked = storeGet(storageKey) === "1";
    check.setAttribute("aria-label", "Mark " + title + " done");
    row.classList.toggle("done", check.checked);
    check.addEventListener("change", () => {
      storeSet(storageKey, check.checked ? "1" : null);
      row.classList.toggle("done", check.checked);
    });
    row.appendChild(check);

    const main = el("span", "idea-main");
    main.appendChild(el("span", "idea-title", title));

    const meta = el("span", "idea-meta");
    if (idea.area) meta.appendChild(document.createTextNode(idea.area));
    if (idea.reservation) {
      if (idea.area) meta.appendChild(document.createTextNode(" "));
      meta.appendChild(el("span", "badge", "reservation"));
    }
    if (idea.area || idea.reservation) main.appendChild(meta);

    if (idea.note) main.appendChild(el("span", "idea-note", idea.note));
    row.appendChild(main);

    if (idea.url) {
      const link = el("a", "idea-link", hostOf(idea.url) || "Website");
      link.href = idea.url;
      link.target = "_blank";
      link.rel = "noopener";
      const arrow = el("span", null, " ↗");
      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      row.appendChild(link);
    }

    return row;
  }

  function render() {
    sectionsRoot.textContent = "";

    orderedKeys().forEach((key) => {
      const ids = boardState[key] || [];
      const section = el("section", "idea-group reveal");
      const groupHead = el("div", "idea-group-head");
      groupHead.appendChild(el("h2", null, bucketLabel(key)));
      groupHead.appendChild(el("span", "planner-progress",
        ids.length ? String(ids.length) : "empty"));
      section.appendChild(groupHead);

      const list = el("ul");
      list.setAttribute("data-move-lane", "bucket:" + key);
      ids.forEach((id) => list.appendChild(renderIdea(id)));
      section.appendChild(list);
      sectionsRoot.appendChild(section);
    });

    revealStagger();
  }

  function laneIds(lane) {
    if (lane.indexOf("bucket:") !== 0) return null;
    const key = lane.slice(7);
    if (!boardState[key]) boardState[key] = [];
    return boardState[key];
  }

  function moveIdea(detail) {
    const from = laneIds(detail.fromLane);
    const to = laneIds(detail.toLane);
    if (!from || !to) return;

    const fromIndex = from.indexOf(detail.id);
    if (fromIndex === -1) return;
    from.splice(fromIndex, 1);

    let insertAt = to.length;
    if (detail.beforeId) {
      const beforeIndex = to.indexOf(detail.beforeId);
      if (beforeIndex !== -1) insertAt = beforeIndex;
    }
    to.splice(insertAt, 0, detail.id);

    saveBoard();
    render();
    const idea = ideaById.get(detail.id);
    announce((idea && idea.title ? idea.title : "Idea") + " moved.");
  }

  render();

  if (window.NYCMove && window.NYCMove.attach) {
    window.NYCMove.attach(app, {
      onMove: moveIdea
    });
  }
})();
