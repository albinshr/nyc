/* Days page — simple single-day view focused on today (New York time),
   with horizontal day chips, swipe/arrow navigation, and suggestions
   tucked cleanly at the bottom. Local edits persist in nyc:planner:v2. */
(() => {
  "use strict";

  const app = document.getElementById("app");
  const PLAN_KEY = "nyc:planner:v2";
  const TIMES_KEY = "nyc:times:v1";

  function loadTimeOverrides() {
    try {
      const raw = localStorage.getItem(TIMES_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  const timeOverrides = loadTimeOverrides();

  function saveTimeOverrides() {
    storeSet(TIMES_KEY, JSON.stringify(timeOverrides));
  }

  function parseTime(value) {
    const m = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(String(value || ""));
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h > 29 || min > 59) return null;
    return h * 60 + min;
  }

  function formatTime(minutes) {
    const total = ((minutes % 1440) + 1440) % 1440;
    const h = Math.floor(total / 60);
    const m = total % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  }

  function effectiveTime(entry) {
    if (Object.prototype.hasOwnProperty.call(timeOverrides, entry.id)) {
      return timeOverrides[entry.id];
    }
    return entry.t || "";
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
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
      // Still works for this session if storage is unavailable.
    }
  }

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted", "Trip data is missing. data.js did not load."));
    return;
  }

  const days = Array.isArray(TRIP.days) ? TRIP.days : [];
  const ideas = Array.isArray(TRIP.ideas) ? TRIP.ideas : [];

  if (!days.length) {
    app.appendChild(el("p", "muted", "No day plans yet."));
    return;
  }

  function nycTodayIso() {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(new Date());
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      if (map.year && map.month && map.day) {
        return map.year + "-" + map.month + "-" + map.day;
      }
    } catch (e) {
      // Fall back to local date below.
    }
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  const todayIso = nycTodayIso();
  const todayIndex = days.findIndex((d) => d.iso === todayIso);

  function initialDayIndex() {
    if (todayIndex !== -1) return todayIndex;
    const nextIdx = days.findIndex((d) => d.iso && d.iso > todayIso);
    return nextIdx !== -1 ? nextIdx : 0;
  }

  let activeIndex = initialDayIndex();

  function planEntry(day, item, index) {
    return {
      id: "plan:" + day.iso + ":" + index,
      kind: "plan",
      sourceIso: day.iso,
      sourceIndex: index,
      t: typeof item.t === "string" ? item.t : "",
      task: item.task || "Untitled item",
      must: !!item.must
    };
  }

  function seedPlan() {
    const columns = {};
    days.forEach((day) => {
      const items = Array.isArray(day.checklist) ? day.checklist : [];
      columns[day.iso] = items.map((item, index) => planEntry(day, item, index));
    });
    return { version: 2, columns };
  }

  function loadPlan() {
    const raw = storeGet(PLAN_KEY);
    if (!raw) return seedPlan();
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 2 || !parsed.columns || typeof parsed.columns !== "object") {
        return seedPlan();
      }
      days.forEach((day) => {
        if (!Array.isArray(parsed.columns[day.iso])) {
          const items = Array.isArray(day.checklist) ? day.checklist : [];
          parsed.columns[day.iso] = items.map((item, index) => planEntry(day, item, index));
        }
      });
      return parsed;
    } catch (e) {
      return seedPlan();
    }
  }

  let plan = loadPlan();

  function savePlan() {
    storeSet(PLAN_KEY, JSON.stringify(plan));
  }

  function entryStorageKey(entry) {
    return "nyc:plan-check:" + entry.id;
  }

  function entryDone(entry) {
    if (storeGet(entryStorageKey(entry)) === "1") return true;
    if (entry.kind === "plan") {
      return storeGet("nyc:check:" + entry.sourceIso + ":" + entry.sourceIndex) === "1";
    }
    return false;
  }

  function setEntryDone(entry, done) {
    storeSet(entryStorageKey(entry), done ? "1" : null);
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

  function addItemToDay(iso, text) {
    const task = cleanInput(text);
    if (!task) return false;
    if (!Array.isArray(plan.columns[iso])) plan.columns[iso] = [];
    plan.columns[iso].push({
      id: customId(),
      kind: "custom",
      t: "",
      task
    });
    savePlan();
    render();
    return true;
  }

  function removeCustomItem(iso, id) {
    const list = plan.columns[iso];
    if (!Array.isArray(list)) return;
    const idx = list.findIndex((item) => item.id === id && item.kind === "custom");
    if (idx === -1) return;
    list.splice(idx, 1);
    savePlan();
    render();
  }

  function moveEntry(detail) {
    if (!detail || !detail.fromLane || !detail.toLane) return;
    if (detail.fromLane.indexOf("day:") !== 0 || detail.toLane.indexOf("day:") !== 0) return;
    const from = plan.columns[detail.fromLane.slice(4)];
    const to = plan.columns[detail.toLane.slice(4)];
    if (!Array.isArray(from) || !Array.isArray(to)) return;
    const fromIndex = from.findIndex((e) => e.id === detail.id);
    if (fromIndex === -1) return;
    const entry = from.splice(fromIndex, 1)[0];
    let insertAt = to.length;
    if (detail.beforeId) {
      const beforeIndex = to.findIndex((e) => e.id === detail.beforeId);
      if (beforeIndex !== -1) insertAt = beforeIndex;
    }
    to.splice(insertAt, 0, entry);
    savePlan();
    render();
  }

  function selectDay(index) {
    const clamped = Math.max(0, Math.min(days.length - 1, index));
    if (clamped === activeIndex) return;
    activeIndex = clamped;
    render();
  }

  // Header
  const head = el("header", "days-head");
  const titleRow = el("div", "days-title-row");
  titleRow.appendChild(el("h1", null, "Days"));

  const headActions = el("div", "days-head-actions");
  const todayBtn = el("button", "days-pill-btn", "Today");
  todayBtn.type = "button";
  todayBtn.addEventListener("click", () => {
    if (todayIndex !== -1) selectDay(todayIndex);
  });
  headActions.appendChild(todayBtn);

  const resetBtn = el("button", "text-button", "Reset");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", () => {
    if (!window.confirm("Reset day checklists to the default plan?")) return;
    storeSet(PLAN_KEY, null);
    plan = seedPlan();
    render();
  });
  headActions.appendChild(resetBtn);
  titleRow.appendChild(headActions);
  head.appendChild(titleRow);
  app.appendChild(head);

  // Day chip strip
  const chipStrip = el("nav", "day-chips");
  chipStrip.setAttribute("aria-label", "Select a trip day");
  app.appendChild(chipStrip);

  // Main dynamic container
  const stage = el("div", "day-stage");
  app.appendChild(stage);

  // Swipe support on the day card
  let touchStartX = 0;
  let touchStartY = 0;
  stage.addEventListener("touchstart", (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    if (!e.changedTouches || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx < 0 && activeIndex < days.length - 1) selectDay(activeIndex + 1);
    else if (dx > 0 && activeIndex > 0) selectDay(activeIndex - 1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "ArrowRight" && activeIndex < days.length - 1) selectDay(activeIndex + 1);
    else if (e.key === "ArrowLeft" && activeIndex > 0) selectDay(activeIndex - 1);
  });

  function renderChips() {
    while (chipStrip.firstChild) chipStrip.removeChild(chipStrip.firstChild);
    days.forEach((day, idx) => {
      const btn = el("button", "day-chip");
      btn.type = "button";
      const isToday = day.iso === todayIso;
      const isActive = idx === activeIndex;
      if (isActive) btn.classList.add("active");
      if (isToday) btn.classList.add("is-today");
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");

      btn.appendChild(el("span", "day-chip-date", day.date || day.iso));
      btn.appendChild(el("span", "day-chip-dow",
        isToday ? "Today" : (day.day ? day.day.slice(0, 3) : "")));

      btn.addEventListener("click", () => selectDay(idx));
      chipStrip.appendChild(btn);

      if (isActive && typeof btn.scrollIntoView === "function") {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });

    todayBtn.hidden = todayIndex === -1 || activeIndex === todayIndex;
  }

  function renderDayCard(day) {
    const card = el("section", "day-card");
    card.setAttribute("data-day", day.iso || "");

    // Top bar: title + prev/next + progress
    const cardHead = el("header", "day-card-head");
    const titleWrap = el("div", "day-card-title");

    const headingLine = el("div", "day-heading-line");
    const heading = (day.date || day.iso) + (day.day ? " · " + day.day : "");
    headingLine.appendChild(el("h2", null, heading));
    if (day.iso === todayIso) {
      headingLine.appendChild(el("span", "today-badge", "Today"));
    }
    titleWrap.appendChild(headingLine);

    if (day.theme) titleWrap.appendChild(el("p", "day-theme", day.theme));
    cardHead.appendChild(titleWrap);

    const entries = plan.columns[day.iso] || [];
    const progress = el("span", "planner-progress");
    const updateProgress = () => {
      const done = entries.filter(entryDone).length;
      progress.textContent = entries.length ? done + "/" + entries.length : "0/0";
    };
    updateProgress();
    cardHead.appendChild(progress);
    card.appendChild(cardHead);

    if (day.notes) {
      card.appendChild(el("p", "day-note-banner", day.notes));
    }
    card.appendChild(el("p", "day-edit-hint", "Tap a time to edit it — every later stop shifts automatically to keep the schedule tight."));

    // Simple clean checklist
    const list = el("ul", "day-list");
    list.setAttribute("data-move-lane", "day:" + day.iso);

    entries.forEach((entry) => {
      const li = el("li", "day-row");
      li.setAttribute("data-move-id", entry.id);

      const check = el("input");
      check.type = "checkbox";
      check.checked = entryDone(entry);
      check.setAttribute("aria-label", "Mark " + entry.task + " done");
      li.classList.toggle("done", check.checked);
      check.addEventListener("change", () => {
        setEntryDone(entry, check.checked);
        li.classList.toggle("done", check.checked);
        updateProgress();
      });
      li.appendChild(check);

      const body = el("div", "day-row-body");
      const line = el("div", "day-row-line");

      const entryIndex = entries.indexOf(entry);
      const timeBtn = el("button", "time time-edit", effectiveTime(entry) || "+time");
      timeBtn.type = "button";
      timeBtn.title = "Tap to edit — later stops shift to keep the schedule";
      timeBtn.setAttribute("aria-label", "Edit time for " + entry.task);
      timeBtn.addEventListener("click", () => {
        if (line.querySelector("input.time-input")) return;
        const input = el("input", "time-input");
        input.type = "text";
        input.value = effectiveTime(entry);
        input.placeholder = "14:00";
        input.maxLength = 5;
        input.setAttribute("aria-label", "Time for " + entry.task);
        timeBtn.replaceWith(input);
        input.focus();
        input.select();

        let finished = false;
        const finish = (commit) => {
          if (finished) return;
          finished = true;
          const raw = commit ? input.value.trim() : effectiveTime(entry);
          if (commit && raw !== effectiveTime(entry)) {
            const oldMins = parseTime(effectiveTime(entry));
            const newMins = parseTime(raw);
            if (raw === "" || newMins !== null) {
              timeOverrides[entry.id] = raw;
              if (oldMins !== null && newMins !== null && entryIndex !== -1) {
                const delta = newMins - oldMins;
                if (delta !== 0) {
                  for (let i = entryIndex + 1; i < entries.length; i++) {
                    const later = entries[i];
                    const laterMins = parseTime(effectiveTime(later));
                    if (laterMins !== null) {
                      timeOverrides[later.id] = formatTime(laterMins + delta);
                    }
                  }
                }
              }
              saveTimeOverrides();
              render();
              return;
            }
          }
          input.replaceWith(timeBtn);
        };

        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") finish(true);
          else if (ev.key === "Escape") finish(false);
        });
        input.addEventListener("blur", () => finish(true));
      });
      line.appendChild(timeBtn);
      line.appendChild(el("span", "day-row-task", entry.task));
      body.appendChild(line);

      if (entry.must) {
        const marks = el("div", "day-row-marks");
        marks.appendChild(el("span", "badge", "must"));
        body.appendChild(marks);
      }
      li.appendChild(body);

      if (entry.kind === "custom") {
        const rm = el("button", "planner-remove", "×");
        rm.type = "button";
        rm.setAttribute("aria-label", "Remove " + entry.task);
        rm.addEventListener("click", () => removeCustomItem(day.iso, entry.id));
        li.appendChild(rm);
      }

      list.appendChild(li);
    });
    card.appendChild(list);

    // Quick add form
    const form = el("form", "planner-add");
    const input = el("input");
    input.type = "text";
    input.required = true;
    input.maxLength = 120;
    input.autocomplete = "off";
    input.placeholder = "Add a stop to " + (day.date || "today") + "…";
    input.setAttribute("aria-label", input.placeholder);
    form.appendChild(input);

    const addBtn = el("button", "text-button", "Add");
    addBtn.type = "submit";
    form.appendChild(addBtn);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (addItemToDay(day.iso, input.value)) input.value = "";
    });
    card.appendChild(form);

    // Prev / Next day footer buttons
    const pager = el("div", "day-pager");
    const prevBtn = el("button", "day-pager-btn");
    prevBtn.type = "button";
    if (activeIndex > 0) {
      prevBtn.textContent = "← " + days[activeIndex - 1].date;
      prevBtn.addEventListener("click", () => selectDay(activeIndex - 1));
    } else {
      prevBtn.textContent = "← Start";
      prevBtn.disabled = true;
    }

    const swipeHint = el("span", "day-swipe-hint", "Swipe to switch days");

    const nextBtn = el("button", "day-pager-btn");
    nextBtn.type = "button";
    if (activeIndex < days.length - 1) {
      nextBtn.textContent = days[activeIndex + 1].date + " →";
      nextBtn.addEventListener("click", () => selectDay(activeIndex + 1));
    } else {
      nextBtn.textContent = "End →";
      nextBtn.disabled = true;
    }

    pager.appendChild(prevBtn);
    pager.appendChild(swipeHint);
    pager.appendChild(nextBtn);
    card.appendChild(pager);

    return card;
  }

  function renderSuggestions(day) {
    const wrap = el("section", "day-suggestions");
    const daySuggestions = Array.isArray(day.suggestions) ? day.suggestions : [];

    if (daySuggestions.length) {
      wrap.appendChild(el("h3", "suggestions-heading", "Suggestions for " + (day.date || "today")));
      const ul = el("ul", "suggestions-list");
      daySuggestions.forEach((text) => {
        const li = el("li", "suggestion-row");
        li.appendChild(el("span", "suggestion-text", text));
        const btn = el("button", "suggestion-add", "+ Add");
        btn.type = "button";
        btn.addEventListener("click", () => addItemToDay(day.iso, text));
        li.appendChild(btn);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
    }

    if (ideas.length) {
      const details = el("details", "suggestions-more");
      details.appendChild(el("summary", null, "All saved ideas (" + ideas.length + ")"));
      const ul = el("ul", "suggestions-list");
      ideas.forEach((idea) => {
        const li = el("li", "suggestion-row");
        const info = el("div", "suggestion-info");
        info.appendChild(el("span", "suggestion-text", idea.title || "Idea"));
        if (idea.area) info.appendChild(el("span", "suggestion-area", idea.area));
        li.appendChild(info);

        const btn = el("button", "suggestion-add", "+ Add");
        btn.type = "button";
        btn.addEventListener("click", () => addItemToDay(day.iso, idea.title || "Idea"));
        li.appendChild(btn);
        ul.appendChild(li);
      });
      details.appendChild(ul);
      wrap.appendChild(details);
    }

    return wrap;
  }

  function render() {
    renderChips();
    while (stage.firstChild) stage.removeChild(stage.firstChild);
    const day = days[activeIndex];
    stage.appendChild(renderDayCard(day));
    stage.appendChild(renderSuggestions(day));
  }

  render();

  if (window.NYCMove && window.NYCMove.attach) {
    window.NYCMove.attach(app, { onMove: moveEntry });
  }
})();
