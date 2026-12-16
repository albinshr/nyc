/* Days page — day-by-day plan rendered into #app.
   Day chips pick a day, the detail card supports horizontal swipe,
   and checklist state persists in localStorage (nyc:check:{iso}:{index}).
   No maps, no sync. Every field is guarded so the page still renders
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
      // Private browsing or full storage — the checkbox still works
      // for this session, it just does not persist.
    }
  }

  const head = el("header");
  head.appendChild(el("h1", null, "Days"));
  head.appendChild(el("p", "muted",
    "The plan for each day — tap a chip or swipe the card sideways."));
  app.appendChild(head);

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted",
      "Trip data is missing — data.js did not load."));
    return;
  }

  const days = Array.isArray(TRIP.days) ? TRIP.days : [];

  if (!days.length) {
    app.appendChild(el("p", "muted",
      "No day plans yet — they are still being written."));
    return;
  }

  const chips = el("div", "day-chips reveal");
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Pick a day");
  const detail = el("div", "day-detail reveal");
  app.appendChild(chips);
  app.appendChild(detail);

  function items(day) {
    return Array.isArray(day.checklist) ? day.checklist : [];
  }

  function checkKey(day, i) {
    return "nyc:check:" + day.iso + ":" + i;
  }

  function doneCount(day) {
    let n = 0;
    items(day).forEach((item, i) => {
      if (storeGet(checkKey(day, i)) === "1") n++;
    });
    return n;
  }

  const chipButtons = [];
  const chipProgs = [];
  let progressEl = null;
  let current = -1;
  let leaveTimer = null;
  let enterTimer = null;

  function refreshProgress(i) {
    const day = days[i];
    const total = items(day).length;
    if (!total || !chipProgs[i]) return;
    const done = doneCount(day);
    chipProgs[i].textContent = done === total ? "✓" : done + "/" + total;
    chipButtons[i].classList.toggle("day-chip-done", done === total);
    if (i === current && progressEl) {
      progressEl.textContent = done + "/" + total + " done";
    }
  }

  function renderDetail(day) {
    detail.textContent = "";

    const headRow = el("div", "day-head");
    const h2 = el("h2");
    let title = (day.date || day.iso || "Day") +
      (day.day ? " · " + day.day : "");
    if (day.base) title += " — " + day.base;
    h2.textContent = title;
    headRow.appendChild(h2);

    const total = items(day).length;
    progressEl = total ? el("span", "day-progress") : null;
    if (progressEl) headRow.appendChild(progressEl);
    detail.appendChild(headRow);

    if (day.theme) {
      detail.appendChild(el("p", "day-theme", day.theme));
    }

    detail.appendChild(el("p", "muted day-stay",
      "Stay: " + (day.stay || "TBD")));

    if (total) {
      const ul = el("ul", "checklist");
      items(day).forEach((item, k) => {
        const li = el("li");
        if (item.must) li.classList.add("day-must");
        if (item.choice) li.classList.add("day-choice");

        const label = el("label");
        const cb = el("input");
        cb.type = "checkbox";
        const key = checkKey(day, k);
        cb.checked = storeGet(key) === "1";
        li.classList.toggle("done", cb.checked);
        cb.addEventListener("change", () => {
          storeSet(key, cb.checked ? "1" : null);
          li.classList.toggle("done", cb.checked);
          refreshProgress(current);
        });
        label.appendChild(cb);

        if (item.t) {
          label.appendChild(document.createTextNode(" "));
          label.appendChild(el("span", "time", item.t));
        }
        label.appendChild(document.createTextNode(" "));
        label.appendChild(el("span", "task", item.task || ""));

        // Text badges so must/choice meaning never rides on color alone.
        if (item.must) {
          label.appendChild(document.createTextNode(" "));
          label.appendChild(el("span", "badge", "must"));
        }
        if (item.choice) {
          label.appendChild(document.createTextNode(" "));
          label.appendChild(el("span", "badge", "either/or"));
        }

        li.appendChild(label);
        ul.appendChild(li);
      });
      detail.appendChild(ul);
    }

    if (day.notes) {
      detail.appendChild(el("p", "muted day-notes", day.notes));
    }
  }

  function show(i, animate) {
    const next = Math.max(0, Math.min(days.length - 1, i));
    if (next === current) return;
    current = next;

    chipButtons.forEach((b, j) => {
      b.classList.toggle("active", j === current);
      if (j === current) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    if (chipButtons[current] && chipButtons[current].scrollIntoView) {
      chipButtons[current].scrollIntoView({
        block: "nearest", inline: "center", behavior: "smooth",
      });
    }

    if (leaveTimer) clearTimeout(leaveTimer);
    if (enterTimer) clearTimeout(enterTimer);

    if (!animate || reduceMotion) {
      detail.classList.remove("leaving", "entering");
      renderDetail(days[current]);
      refreshProgress(current);
      return;
    }

    detail.classList.remove("entering");
    detail.classList.add("leaving");
    leaveTimer = setTimeout(() => {
      leaveTimer = null;
      renderDetail(days[current]);
      refreshProgress(current);
      detail.classList.remove("leaving");
      detail.classList.add("entering");
      enterTimer = setTimeout(() => {
        enterTimer = null;
        detail.classList.remove("entering");
      }, 180);
    }, 140);
  }

  days.forEach((day, i) => {
    const b = el("button", "day-chip");
    b.type = "button";
    const shortDay = day.day && day.day.length > 3 ? day.day.slice(0, 3) : day.day;
    const label = (day.date || day.iso || "Day") +
      (shortDay ? " · " + shortDay : "");
    b.appendChild(document.createTextNode(label));
    if (items(day).length) {
      chipProgs[i] = el("span", "day-chip-prog");
      b.appendChild(chipProgs[i]);
    }
    b.addEventListener("click", () => show(i, true));
    chipButtons[i] = b;
    chips.appendChild(b);
  });
  days.forEach((day, i) => refreshProgress(i));

  // Swipe left/right on the detail card to move between days.
  // 50px threshold, and only when the gesture is more horizontal
  // than vertical so scrolling the list never triggers it.
  let touchX = 0;
  let touchY = 0;
  detail.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    touchX = t.clientX;
    touchY = t.clientY;
  }, { passive: true });
  detail.addEventListener("touchend", (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchX;
    const dy = t.clientY - touchY;
    if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
    show(current + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  // Land on today's day when it falls inside the trip;
  // off-trip dates snap to the nearest day.
  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function startIndex() {
    const now = new Date();
    const iso = now.getFullYear() + "-" +
      pad2(now.getMonth() + 1) + "-" + pad2(now.getDate());
    for (let i = 0; i < days.length; i++) {
      if (days[i].iso === iso) return i;
    }
    let best = 0;
    let bestDist = Infinity;
    days.forEach((day, i) => {
      const stamp = new Date(day.iso + "T12:00:00");
      if (isNaN(stamp.getTime())) return;
      const dist = Math.abs(stamp.getTime() - now.getTime());
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  }

  show(startIndex(), false);
  revealStagger();
})();
