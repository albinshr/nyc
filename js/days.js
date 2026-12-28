/* Days page — a local planner. data.js seeds the board, while added
   items and rearrangement stay in this browser under nyc:planner:v1.
   Booking claims and shared trip facts do not change when cards move. */
(() => {
  "use strict";

  const app = document.getElementById("app");
  const PLAN_KEY = "nyc:planner:v1";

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
      const delay = reduceMotion ? 0 : 30 + Math.min(i * 40, 180);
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
      // The board still works for this session if storage is unavailable.
    }
  }

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted",
      "Trip data is missing. data.js did not load."));
    return;
  }

  const days = Array.isArray(TRIP.days) ? TRIP.days : [];
  const ideas = Array.isArray(TRIP.ideas) ? TRIP.ideas : [];

  const head = el("header");
  head.appendChild(el("h1", null, "Planner"));
  head.appendChild(el("p", "muted",
    "Add items, move them into a day, and drag or use the move menu to rearrange them. Changes stay in this browser."));
  app.appendChild(head);

  if (!days.length) {
    app.appendChild(el("p", "muted",
      "No day plans yet. They are still being written."));
    return;
  }

  const tools = el("div", "planner-tools");
  const resetButton = el("button", "text-button", "Reset layout");
  resetButton.type = "button";
  tools.appendChild(resetButton);
  app.appendChild(tools);

  const status = el("p", "planner-status");
  status.hidden = true;
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  app.appendChild(status);

  function dayLabel(day) {
    return (day.date || day.iso || "Day") +
      (day.day ? " · " + day.day.slice(0, 3) : "");
  }

  function planEntry(day, item, index) {
    return {
      id: "plan:" + day.iso + ":" + index,
      kind: "plan",
      sourceIso: day.iso,
      sourceIndex: index,
      t: typeof item.t === "string" ? item.t : "",
      task: item.task || "Untitled item",
      must: !!item.must,
      choice: item.choice || ""
    };
  }

  function ideaEntry(idea, index) {
    const ideaId = idea.id || "idea-" + index;
    return {
      id: "idea:" + ideaId,
      kind: "idea",
      ideaId,
      title: idea.title || "Idea",
      area: idea.area || "",
      note: idea.note || "",
      reservation: !!idea.reservation
    };
  }

  function seedPlan() {
    const columns = {};
    days.forEach((day) => {
      const items = Array.isArray(day.checklist) ? day.checklist : [];
      columns[day.iso] = items.map((item, index) => planEntry(day, item, index));
    });
    return {
      version: 1,
      columns,
      bank: ideas.map((idea, index) => ideaEntry(idea, index))
    };
  }

  function validStoredPlan(value) {
    return value && value.version === 1 &&
      value.columns && typeof value.columns === "object" &&
      Array.isArray(value.bank);
  }

  function loadPlan() {
    const raw = storeGet(PLAN_KEY);
    if (!raw) return seedPlan();
    try {
      const parsed = JSON.parse(raw);
      if (!validStoredPlan(parsed)) return seedPlan();
      days.forEach((day) => {
        if (!Array.isArray(parsed.columns[day.iso])) parsed.columns[day.iso] = [];
      });
      return parsed;
    } catch (e) {
      return seedPlan();
    }
  }

  let plan = loadPlan();
  const progressNodes = {};
  let focusAfterRender = null;

  function savePlan() {
    storeSet(PLAN_KEY, JSON.stringify(plan));
  }

  function entryLabel(entry) {
    return entry.kind === "idea" ? entry.title : entry.task;
  }

  function entryStorageKey(entry) {
    if (entry.kind === "idea") return "nyc:idea:" + entry.ideaId;
    return "nyc:plan-check:" + entry.id;
  }

  function entryDone(entry) {
    const current = storeGet(entryStorageKey(entry)) === "1";
    if (current || entry.kind !== "plan") return current;
    const legacyKey = "nyc:check:" + entry.sourceIso + ":" + entry.sourceIndex;
    return storeGet(legacyKey) === "1";
  }

  function setEntryDone(entry, done) {
    storeSet(entryStorageKey(entry), done ? "1" : null);
  }

  function laneEntries(lane) {
    if (lane === "bank") return plan.bank;
    if (lane && lane.indexOf("day:") === 0) {
      const iso = lane.slice(4);
      if (!Array.isArray(plan.columns[iso])) plan.columns[iso] = [];
      return plan.columns[iso];
    }
    return null;
  }

  function laneName(lane) {
    if (lane === "bank") return "Unscheduled";
    if (!lane || lane.indexOf("day:") !== 0) return "Unknown";
    const iso = lane.slice(4);
    const day = days.filter((item) => item.iso === iso)[0];
    return day ? dayLabel(day) : iso;
  }

  function announce(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  function updateProgress(iso) {
    const node = progressNodes[iso];
    if (!node) return;
    const entries = plan.columns[iso] || [];
    const done = entries.filter(entryDone).length;
    node.textContent = entries.length ? done + "/" + entries.length : "empty";
  }

  function badge(text) {
    return el("span", "badge", text);
  }

  function findEntryDay(id) {
    for (const iso of Object.keys(plan.columns)) {
      if ((plan.columns[iso] || []).some((entry) => entry.id === id)) return iso;
    }
    return null;
  }

  function customId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return "custom:" + window.crypto.randomUUID();
    }
    return "custom:" + Date.now().toString(36) + ":" + Math.random().toString(36).slice(2);
  }

  function cleanInput(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function moveEntry(detail) {
    const from = laneEntries(detail.fromLane);
    const to = laneEntries(detail.toLane);
    if (!from || !to) return;

    const fromIndex = from.findIndex((entry) => entry.id === detail.id);
    if (fromIndex === -1) return;

    const entry = from.splice(fromIndex, 1)[0];
    let insertAt = to.length;
    if (detail.beforeId) {
      const beforeIndex = to.findIndex((item) => item.id === detail.beforeId);
      if (beforeIndex !== -1) insertAt = beforeIndex;
    }
    to.splice(insertAt, 0, entry);

    savePlan();
    focusAfterRender = "[data-move-id=\"" + CSS.escape(entry.id) + "\"] .move-handle";
    render();
    announce(entryLabel(entry) + " moved to " + laneName(detail.toLane) + ".");
  }

  function addCustomEntry(title, lane) {
    const task = cleanInput(title);
    if (!task) {
      announce("Write something before adding it.");
      return false;
    }
    const entries = laneEntries(lane);
    if (!entries) return false;

    entries.push({
      id: customId(),
      kind: "custom",
      t: "",
      task
    });
    savePlan();
    focusAfterRender = "[data-add-lane=\"" + CSS.escape(lane) + "\"] input";
    render();
    announce(task + " added to " + laneName(lane) + ".");
    return true;
  }

  function removeCustomEntry(entry, lane) {
    if (entry.kind !== "custom") return;
    if (!window.confirm("Remove this custom item?")) return;
    const entries = laneEntries(lane);
    if (!entries) return;
    const index = entries.findIndex((item) => item.id === entry.id);
    if (index === -1) return;
    entries.splice(index, 1);
    savePlan();
    render();
    announce(entryLabel(entry) + " removed.");
  }

  function moveSelect(entry, currentLane, label) {
    const select = el("select", "move-select");
    select.setAttribute("aria-label", "Move " + label + " to another list");

    const placeholder = el("option", null, "Move to");
    placeholder.value = "";
    select.appendChild(placeholder);

    const bankOption = el("option", null, "Unscheduled");
    bankOption.value = "bank";
    bankOption.disabled = currentLane === "bank";
    select.appendChild(bankOption);

    days.forEach((day) => {
      const option = el("option", null, dayLabel(day));
      option.value = "day:" + day.iso;
      option.disabled = currentLane === option.value;
      select.appendChild(option);
    });

    select.value = "";
    select.addEventListener("change", () => {
      if (!select.value) return;
      moveEntry({
        id: entry.id,
        fromLane: currentLane,
        toLane: select.value,
        beforeId: null
      });
    });
    return select;
  }

  function renderEntry(entry, currentLane) {
    const label = entryLabel(entry);
    const item = el("li", "planner-item");
    item.setAttribute("data-move-id", entry.id);
    if (entry.kind) item.classList.add("planner-item-" + entry.kind);

    const handle = el("button", "move-handle", "⋮⋮");
    handle.type = "button";
    handle.setAttribute("aria-label", "Move " + label);
    handle.title = "Drag, or use arrow keys";
    item.appendChild(handle);

    const check = el("input");
    check.type = "checkbox";
    check.checked = entryDone(entry);
    check.setAttribute("aria-label", "Mark " + label + " done");
    check.addEventListener("change", () => {
      setEntryDone(entry, check.checked);
      item.classList.toggle("done", check.checked);
      const dayIso = findEntryDay(entry.id);
      if (dayIso) updateProgress(dayIso);
    });
    item.classList.toggle("done", check.checked);
    item.appendChild(check);

    const main = el("div", "planner-item-main");
    const line = el("div", "planner-item-line");
    if (entry.t) line.appendChild(el("span", "time", entry.t));
    line.appendChild(el("span", "planner-item-title", label));
    main.appendChild(line);

    if (entry.area) {
      main.appendChild(el("p", "planner-item-meta", entry.area));
    }

    const marks = el("div", "planner-item-marks");
    if (entry.must) marks.appendChild(badge("must"));
    if (entry.choice) marks.appendChild(badge("either/or"));
    if (entry.reservation) marks.appendChild(badge("reservation"));
    if (entry.kind === "idea" && currentLane !== "bank") marks.appendChild(badge("idea"));
    if (entry.kind === "custom") marks.appendChild(badge("custom"));
    if (marks.childNodes.length) main.appendChild(marks);

    if (entry.note && entry.kind === "idea") {
      main.appendChild(el("p", "planner-item-note", entry.note));
    }

    item.appendChild(main);

    const actions = el("div", "planner-item-actions");
    actions.appendChild(moveSelect(entry, currentLane, label));
    if (entry.kind === "custom") {
      const remove = el("button", "planner-remove", "Remove");
      remove.type = "button";
      remove.addEventListener("click", () => removeCustomEntry(entry, currentLane));
      actions.appendChild(remove);
    }
    item.appendChild(actions);

    return item;
  }

  function addForm(lane, placeholder) {
    const form = el("form", "planner-add");
    form.setAttribute("data-add-lane", lane);
    const input = el("input");
    input.type = "text";
    input.required = true;
    input.maxLength = 120;
    input.autocomplete = "off";
    input.placeholder = placeholder;
    input.setAttribute("aria-label", placeholder);
    form.appendChild(input);

    const button = el("button", "text-button", "Add");
    button.type = "submit";
    form.appendChild(button);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (addCustomEntry(input.value, lane)) input.value = "";
    });
    return form;
  }

  function renderBank() {
    const section = el("section", "planner-bank");
    const bankHead = el("div", "planner-section-head");
    bankHead.appendChild(el("h2", null, "Unscheduled"));
    bankHead.appendChild(el("span", "planner-progress", String(plan.bank.length)));
    section.appendChild(bankHead);
    section.appendChild(el("p", "muted",
      "Park ideas here, then move them into a day when they become real."));
    section.appendChild(addForm("bank", "Add an unscheduled item"));

    const list = el("ul", "planner-list planner-bank-list");
    list.setAttribute("data-move-lane", "bank");
    plan.bank.forEach((entry) => {
      list.appendChild(renderEntry(entry, "bank"));
    });
    section.appendChild(list);
    return section;
  }

  function renderDay(day) {
    const section = el("section", "planner-day");
    section.setAttribute("data-day", day.iso || "");

    const dayHead = el("header", "planner-day-head");
    const titleWrap = el("div", "planner-day-title");
    titleWrap.appendChild(el("h2", null, dayLabel(day)));
    if (day.theme) titleWrap.appendChild(el("p", "planner-theme", day.theme));
    dayHead.appendChild(titleWrap);

    const progress = el("span", "planner-progress");
    progressNodes[day.iso] = progress;
    dayHead.appendChild(progress);
    section.appendChild(dayHead);

    const list = el("ul", "planner-list");
    list.setAttribute("data-move-lane", "day:" + day.iso);
    (plan.columns[day.iso] || []).forEach((entry) => {
      list.appendChild(renderEntry(entry, "day:" + day.iso));
    });
    section.appendChild(list);
    section.appendChild(addForm("day:" + day.iso, "Add to " + (day.date || "this day")));

    const meta = [];
    if (day.stay) meta.push("Stay: " + day.stay);
    if (day.notes) meta.push(day.notes);
    if (meta.length) {
      const details = el("details", "planner-notes");
      details.appendChild(el("summary", null, "Notes"));
      meta.forEach((text) => details.appendChild(el("p", null, text)));
      section.appendChild(details);
    }

    return section;
  }

  function render() {
    app.querySelectorAll(".planner-board, .planner-bank").forEach((node) => node.remove());
    Object.keys(progressNodes).forEach((key) => delete progressNodes[key]);

    app.appendChild(renderBank());
    const board = el("div", "planner-board");
    days.forEach((day) => board.appendChild(renderDay(day)));
    app.appendChild(board);
    days.forEach((day) => updateProgress(day.iso));

    if (focusAfterRender) {
      const focusTarget = app.querySelector(focusAfterRender);
      focusAfterRender = null;
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }
  }

  resetButton.addEventListener("click", () => {
    if (!window.confirm("Reset the planner layout on this browser?")) return;
    storeSet(PLAN_KEY, null);
    plan = seedPlan();
    render();
    announce("Planner layout reset.");
  });

  render();
  revealStagger();

  if (window.NYCMove && window.NYCMove.attach) {
    window.NYCMove.attach(app, {
      onMove: moveEntry
    });
  }
})();
