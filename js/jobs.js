/* Jobs page — prioritized senior software engineering targets.
   Company data lives in jobs-data.js. Application status stays in
   localStorage on this browser. */
(() => {
  "use strict";

  const app = document.getElementById("app");
  const STATUS_KEY_PREFIX = "nyc:job-status:";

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
      if (!value) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) {
      // Status still changes for this session if storage is unavailable.
    }
  }

  if (typeof JOB_TARGETS === "undefined") {
    app.appendChild(el("p", "muted",
      "Job data is missing. jobs-data.js did not load."));
    return;
  }

  const data = JOB_TARGETS;
  const companies = Array.isArray(data.companies) ? data.companies : [];
  const waves = Array.isArray(data.waves) ? data.waves : [];
  const waveById = new Map(waves.map((wave) => [wave.id, wave]));

  const statuses = [
    { value: "", label: "Not started" },
    { value: "referral", label: "Referral asked" },
    { value: "ready", label: "Ready to apply" },
    { value: "applied", label: "Applied" },
    { value: "interviewing", label: "Interviewing" },
    { value: "offer", label: "Offer" },
    { value: "rejected", label: "Rejected" },
    { value: "skipped", label: "Skipped" }
  ];

  const priorityRank = { P0: 0, P1: 1, P2: 2 };
  let priorityFilter = "all";
  let query = "";

  const head = el("header");
  head.appendChild(el("h1", null, "Jobs"));
  head.appendChild(el("p", "muted",
    "A prioritized application list for " + (data.audience || "a senior software engineer") + "."));
  head.appendChild(el("p", "jobs-note", data.note || ""));
  app.appendChild(head);

  if (!companies.length) {
    app.appendChild(el("p", "muted", "No companies are listed yet."));
    return;
  }

  function pruneStatuses() {
    try {
      const validIds = new Set(companies.map((company) => company.id));
      for (let index = localStorage.length - 1; index >= 0; index--) {
        const key = localStorage.key(index);
        if (!key || key.indexOf(STATUS_KEY_PREFIX) !== 0) continue;
        const id = key.slice(STATUS_KEY_PREFIX.length);
        if (!validIds.has(id)) localStorage.removeItem(key);
      }
    } catch (e) {
      // Pruning is optional.
    }
  }

  pruneStatuses();

  function statusFor(company) {
    return storeGet(STATUS_KEY_PREFIX + company.id) || "";
  }

  function statusLabel(value) {
    const found = statuses.filter((status) => status.value === value)[0];
    return found ? found.label : statuses[0].label;
  }

  function companySort(a, b) {
    const pa = priorityRank[a.priority] == null ? 3 : priorityRank[a.priority];
    const pb = priorityRank[b.priority] == null ? 3 : priorityRank[b.priority];
    if (pa !== pb) return pa - pb;
    return a.name.localeCompare(b.name);
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "Careers";
    }
  }

  function renderStrategy() {
    const section = el("section", "jobs-strategy");
    section.appendChild(el("h2", null, "Application plan"));

    const grid = el("div", "jobs-wave-grid");
    waves.forEach((wave) => {
      const card = el("article", "jobs-wave-card");
      card.appendChild(el("span", "jobs-wave-window", wave.window || ""));
      card.appendChild(el("h3", null, wave.label || "Wave"));
      if (wave.note) card.appendChild(el("p", null, wave.note));
      grid.appendChild(card);
    });
    section.appendChild(grid);

    const legend = el("div", "jobs-legend");
    legend.appendChild(el("span", "badge priority-p0", "P0 first choices"));
    legend.appendChild(el("span", "badge priority-p1", "P1 strong second wave"));
    legend.appendChild(el("span", "badge priority-p2", "P2 selective or backup"));
    section.appendChild(legend);
    return section;
  }

  app.appendChild(renderStrategy());

  const tools = el("div", "jobs-tools");
  const search = el("input", "jobs-search");
  search.type = "search";
  search.placeholder = "Filter companies";
  search.setAttribute("aria-label", "Filter companies");
  tools.appendChild(search);

  const filterButtons = el("div", "jobs-filters");
  [
    ["all", "All"],
    ["P0", "P0"],
    ["P1", "P1"],
    ["P2", "P2"]
  ].forEach(([value, label]) => {
    const button = el("button", "text-button jobs-filter", label);
    button.type = "button";
    button.dataset.priority = value;
    button.addEventListener("click", () => {
      priorityFilter = value;
      renderList();
      updateFilterButtons();
    });
    filterButtons.appendChild(button);
  });
  tools.appendChild(filterButtons);
  app.appendChild(tools);

  const summary = el("p", "jobs-summary");
  app.appendChild(summary);

  const listRoot = el("div", "jobs-list-root");
  app.appendChild(listRoot);

  function updateFilterButtons() {
    filterButtons.querySelectorAll(".jobs-filter").forEach((button) => {
      const active = button.dataset.priority === priorityFilter;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-pressed", "true");
      else button.setAttribute("aria-pressed", "false");
    });
  }

  function updateSummary(visibleCompanies) {
    const counts = {
      applied: 0,
      interviewing: 0,
      offer: 0,
      active: 0
    };
    visibleCompanies.forEach((company) => {
      const value = statusFor(company);
      if (value === "applied") counts.applied++;
      if (value === "interviewing") counts.interviewing++;
      if (value === "offer") counts.offer++;
      if (["referral", "ready", "applied", "interviewing"].indexOf(value) !== -1) {
        counts.active++;
      }
    });
    summary.textContent = visibleCompanies.length + " shown of " + companies.length + " targets · " +
      counts.active + " active · " +
      counts.applied + " applied · " +
      counts.interviewing + " interviewing · " +
      counts.offer + " offers";
  }

  function matches(company) {
    if (priorityFilter !== "all" && company.priority !== priorityFilter) return false;
    if (!query) return true;
    const wave = waveById.get(company.wave);
    const haystack = [
      company.name,
      company.field,
      company.location,
      company.why,
      wave ? wave.label : "",
      wave ? wave.window : "",
      statusLabel(statusFor(company))
    ].join(" ").toLowerCase();
    return haystack.indexOf(query) !== -1;
  }

  function statusSelect(company) {
    const select = el("select", "job-status");
    select.setAttribute("aria-label", "Application status for " + company.name);
    statuses.forEach((status) => {
      const option = el("option", null, status.label);
      option.value = status.value;
      select.appendChild(option);
    });
    select.value = statusFor(company);
    select.dataset.status = select.value || "none";
    select.addEventListener("change", () => {
      storeSet(STATUS_KEY_PREFIX + company.id, select.value);
      select.dataset.status = select.value || "none";
      updateSummary(companies.filter(matches));
    });
    return select;
  }

  function renderCompany(company) {
    const row = el("article", "job-row");
    row.dataset.priority = company.priority || "";

    const main = el("div", "job-main");
    const titleLine = el("div", "job-title-line");
    const title = el("h3", null, company.name);
    titleLine.appendChild(title);
    titleLine.appendChild(el("span", "badge priority-" + (company.priority || "").toLowerCase(), company.priority || "P?"));
    main.appendChild(titleLine);

    const meta = el("p", "job-meta");
    const wave = waveById.get(company.wave);
    meta.textContent = [
      company.field,
      wave ? wave.label + " · " + wave.window : company.wave,
      company.location
    ].filter(Boolean).join(" · ");
    main.appendChild(meta);

    if (company.why) {
      main.appendChild(el("p", "job-why", company.why));
    }

    row.appendChild(main);

    const actions = el("div", "job-actions");
    actions.appendChild(statusSelect(company));
    if (company.url) {
      const link = el("a", "job-link", hostOf(company.url));
      link.href = company.url;
      link.target = "_blank";
      link.rel = "noopener";
      const arrow = el("span", null, " ↗");
      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      actions.appendChild(link);
    }
    row.appendChild(actions);
    return row;
  }

  function renderList() {
    listRoot.textContent = "";
    const visible = companies.filter(matches);
    const applicationWaves = waves.filter((wave) => wave.id !== "prepare");
    let shown = 0;

    applicationWaves.forEach((wave) => {
      const waveId = wave.id;
      const group = visible
        .filter((company) => company.wave === waveId)
        .sort(companySort);
      if (!group.length) return;

      const section = el("section", "jobs-group");
      const groupHead = el("div", "jobs-group-head");
      groupHead.appendChild(el("h2", null,
        wave ? wave.label + " · " + wave.window : waveId));
      groupHead.appendChild(el("span", "planner-progress", String(group.length)));
      section.appendChild(groupHead);
      if (wave && wave.note) {
        section.appendChild(el("p", "muted jobs-group-note", wave.note));
      }

      const list = el("div", "jobs-list");
      group.forEach((company) => {
        list.appendChild(renderCompany(company));
        shown++;
      });
      section.appendChild(list);
      listRoot.appendChild(section);
    });

    const unknownWaveCompanies = visible
      .filter((company) => !applicationWaves.some((wave) => wave.id === company.wave))
      .sort(companySort);
    if (unknownWaveCompanies.length) {
      const section = el("section", "jobs-group");
      const groupHead = el("div", "jobs-group-head");
      groupHead.appendChild(el("h2", null, "Unassigned wave"));
      groupHead.appendChild(el("span", "planner-progress", String(unknownWaveCompanies.length)));
      section.appendChild(groupHead);
      const list = el("div", "jobs-list");
      unknownWaveCompanies.forEach((company) => {
        list.appendChild(renderCompany(company));
        shown++;
      });
      section.appendChild(list);
      listRoot.appendChild(section);
    }

    if (!shown) {
      listRoot.appendChild(el("p", "muted", "No companies match this filter."));
    }
    updateSummary(visible);
  }

  search.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    renderList();
  });

  updateFilterButtons();
  renderList();
})();
