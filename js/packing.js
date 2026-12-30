/* Packing page — one-bag winter NYC checklist sized for the
   Able Carry Daily Plus (21L, 9 in x 14 in x 22 in max).
   Checklist state and custom items stay in localStorage. */
(() => {
  "use strict";

  const app = document.getElementById("app");
  const CHECK_PREFIX = "nyc:pack:";
  const CUSTOM_KEY = "nyc:pack-custom:v1";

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
      const delay = reduceMotion ? 0 : 30 + Math.min(i * 45, 220);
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
      // Checklist state still works in-memory if storage is unavailable.
    }
  }

  function loadCustomItems() {
    const raw = storeGet(CUSTOM_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((entry) =>
        entry && typeof entry.id === "string" && typeof entry.item === "string" && entry.item.trim()
      );
    } catch (e) {
      return [];
    }
  }

  function saveCustomItems(items) {
    storeSet(CUSTOM_KEY, JSON.stringify(items));
  }

  const head = el("header");
  head.appendChild(el("h1", null, "Packing"));
  head.appendChild(el("p", "muted",
    "One-bag winter NYC checklist. Checked items stay in this browser."));
  app.appendChild(head);

  if (typeof TRIP === "undefined" || !TRIP.packing) {
    app.appendChild(el("p", "muted",
      "Packing data is missing. data.js did not load."));
    return;
  }

  const packing = TRIP.packing;
  const bag = packing.bag || {};
  const weather = packing.weather || null;
  const baseGroups = Array.isArray(packing.groups) ? packing.groups : [];

  if (bag.name || bag.dimensions || bag.note) {
    const bagCard = el("section", "pack-bag reveal");
    const bagHead = el("div", "pack-bag-head");
    const bagTitle = [bag.name, bag.volume].filter(Boolean).join(" · ");
    if (bagTitle) bagHead.appendChild(el("span", "pack-bag-name", bagTitle));
    if (bag.dimensions) bagHead.appendChild(el("span", "pack-bag-dims", bag.dimensions));
    bagCard.appendChild(bagHead);
    if (bag.note) bagCard.appendChild(el("p", "pack-bag-note", bag.note));
    if (weather && (weather.summary || weather.note)) {
      const weatherBox = el("div", "pack-weather");
      if (weather.summary) weatherBox.appendChild(el("p", "pack-weather-summary", "Forecast: " + weather.summary));
      if (weather.note) weatherBox.appendChild(el("p", "pack-bag-note", weather.note));
      bagCard.appendChild(weatherBox);
    }
    app.appendChild(bagCard);
  }

  let activeFilter = "all";
  let customItems = loadCustomItems();

  const FILTERS = [
    { id: "all", label: "All" },
    { id: "unpacked", label: "Unpacked" },
    { id: "in-bag", label: "In bag" },
    { id: "wear", label: "Wear on plane" }
  ];

  const toolbar = el("div", "pack-toolbar");
  const filterWrap = el("div", "pack-filters");
  filterWrap.setAttribute("role", "group");
  filterWrap.setAttribute("aria-label", "Filter packing list");

  FILTERS.forEach((f) => {
    const btn = el("button", "text-button pack-filter", f.label);
    btn.type = "button";
    btn.setAttribute("data-filter", f.id);
    btn.addEventListener("click", () => {
      activeFilter = f.id;
      render();
    });
    filterWrap.appendChild(btn);
  });
  toolbar.appendChild(filterWrap);

  const resetBtn = el("button", "text-button", "Reset checks");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", () => {
    allItems().forEach((entry) => storeSet(CHECK_PREFIX + entry.id, null));
    render();
  });
  toolbar.appendChild(resetBtn);
  app.appendChild(toolbar);

  const progressWrap = el("div", "pack-progress-wrap");
  const progressRow = el("div", "pack-progress-row");
  const progressText = el("p", "pack-progress-text");
  progressRow.appendChild(progressText);
  progressWrap.appendChild(progressRow);
  const bar = el("div", "pack-bar");
  const barFill = el("div", "pack-bar-fill");
  bar.appendChild(barFill);
  progressWrap.appendChild(bar);
  app.appendChild(progressWrap);

  const groupsRoot = el("div", "pack-groups");
  app.appendChild(groupsRoot);

  const addForm = el("form", "pack-add");
  const nameInput = el("input", "pack-input");
  nameInput.type = "text";
  nameInput.placeholder = "Add custom item...";
  nameInput.setAttribute("aria-label", "Custom item name");
  nameInput.maxLength = 80;

  const qtyInput = el("input", "pack-input pack-input-qty");
  qtyInput.type = "text";
  qtyInput.placeholder = "Qty";
  qtyInput.setAttribute("aria-label", "Quantity");
  qtyInput.maxLength = 20;

  const addBtn = el("button", "text-button", "Add");
  addBtn.type = "submit";

  addForm.appendChild(nameInput);
  addForm.appendChild(qtyInput);
  addForm.appendChild(addBtn);
  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const label = nameInput.value.trim();
    if (!label) return;
    const qty = qtyInput.value.trim();
    const id = "custom-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    customItems.push({ id: id, item: label, qty: qty || null, note: null, custom: true });
    saveCustomItems(customItems);
    nameInput.value = "";
    qtyInput.value = "";
    render();
    nameInput.focus();
  });
  app.appendChild(addForm);

  function isChecked(id) {
    return storeGet(CHECK_PREFIX + id) === "1";
  }

  function allGroups() {
    const groups = baseGroups.map((g) => ({
      id: g.id,
      label: g.label,
      note: g.note || null,
      items: Array.isArray(g.items) ? g.items : []
    }));
    if (customItems.length) {
      groups.push({
        id: "custom",
        label: "Added by you",
        note: "Stored only in this browser.",
        items: customItems
      });
    }
    return groups;
  }

  function allItems() {
    const out = [];
    allGroups().forEach((g) => g.items.forEach((item) => out.push(item)));
    return out;
  }

  function matchesFilter(entry) {
    if (activeFilter === "unpacked") return !isChecked(entry.id);
    if (activeFilter === "wear") return !!entry.wear;
    if (activeFilter === "in-bag") return !entry.wear;
    return true;
  }

  function updateProgress() {
    const items = allItems();
    const total = items.length;
    const done = items.filter((entry) => isChecked(entry.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    progressText.textContent = done + " / " + total + " packed (" + pct + "%)";
    barFill.style.width = pct + "%";
    resetBtn.disabled = done === 0;
  }

  function render() {
    filterWrap.querySelectorAll(".pack-filter").forEach((btn) => {
      const isActive = btn.getAttribute("data-filter") === activeFilter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    updateProgress();
    groupsRoot.textContent = "";

    let shownCount = 0;

    allGroups().forEach((group) => {
      const visible = group.items.filter(matchesFilter);
      if (!visible.length) return;
      shownCount += visible.length;

      const section = el("section", "pack-group reveal");
      const groupHead = el("div", "pack-group-head");
      groupHead.appendChild(el("h2", null, group.label));
      const groupDone = group.items.filter((entry) => isChecked(entry.id)).length;
      groupHead.appendChild(el("span", "pack-group-count",
        groupDone + " / " + group.items.length));
      section.appendChild(groupHead);

      if (group.note) {
        section.appendChild(el("p", "muted pack-group-note", group.note));
      }

      const list = el("ul", "checklist");
      visible.forEach((entry) => {
        const li = el("li", "pack-row");
        const checked = isChecked(entry.id);
        li.classList.toggle("done", checked);

        const label = el("label");
        const check = el("input");
        check.type = "checkbox";
        check.checked = checked;
        check.addEventListener("change", () => {
          storeSet(CHECK_PREFIX + entry.id, check.checked ? "1" : null);
          li.classList.toggle("done", check.checked);
          updateProgress();
          if (activeFilter === "unpacked" && check.checked) {
            render();
          } else {
            const gDone = group.items.filter((it) => isChecked(it.id)).length;
            const countNode = section.querySelector(".pack-group-count");
            if (countNode) countNode.textContent = gDone + " / " + group.items.length;
          }
        });
        label.appendChild(check);

        const main = el("span", "pack-item-main");
        const top = el("span", "pack-item-top");
        top.appendChild(el("span", "pack-item-name", entry.item));
        if (entry.qty) top.appendChild(el("span", "pack-item-qty", "× " + entry.qty));
        if (entry.wear) top.appendChild(el("span", "badge", "wear"));
        if (entry.optional) top.appendChild(el("span", "badge", "optional"));
        main.appendChild(top);

        if (entry.note) {
          main.appendChild(el("span", "pack-item-note", entry.note));
        }

        label.appendChild(main);
        li.appendChild(label);

        if (entry.custom) {
          const removeBtn = el("button", "pack-remove", "Remove");
          removeBtn.type = "button";
          removeBtn.setAttribute("aria-label", "Remove " + entry.item);
          removeBtn.addEventListener("click", () => {
            storeSet(CHECK_PREFIX + entry.id, null);
            customItems = customItems.filter((it) => it.id !== entry.id);
            saveCustomItems(customItems);
            render();
          });
          li.appendChild(removeBtn);
        }

        list.appendChild(li);
      });

      section.appendChild(list);
      groupsRoot.appendChild(section);
    });

    if (!shownCount) {
      groupsRoot.appendChild(el("p", "muted",
        activeFilter === "unpacked" ? "Everything is packed." : "No items match this filter."));
    }

    revealStagger();
  }

  render();
})();
