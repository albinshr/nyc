/* Book page — shared time-slot board backed by the Cloudflare booking API.
   Anyone with the link can claim, edit, or clear a slot. Values render with
   textContent only; slot definitions stay in data.js. */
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

  if (typeof TRIP === "undefined") {
    app.appendChild(el("p", "muted",
      "Trip data is missing — data.js did not load."));
    return;
  }

  const booking = TRIP.booking || {};
  const slots = Array.isArray(booking.slots) ? booking.slots : [];

  const head = el("header");
  head.appendChild(el("h1", null, "Book time"));
  head.appendChild(el("p", "muted",
    "Flexible hold windows in " + (booking.timezone || "New York time") +
    ". Claim one with your name, or use the note field to propose a different time."));
  head.appendChild(el("p", "booking-warning",
    "Anyone with this link can edit this board. Use a first name and keep contact details minimal."));
  app.appendChild(head);

  if (!slots.length) {
    app.appendChild(el("p", "muted", "No time slots are listed yet."));
    return;
  }

  const tools = el("div", "booking-tools");
  const refreshButton = el("button", "booking-button secondary", "Refresh");
  refreshButton.type = "button";
  tools.appendChild(refreshButton);
  app.appendChild(tools);

  const status = el("p", "booking-status");
  status.hidden = true;
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  app.appendChild(status);

  const list = el("ul", "booking-list reveal");
  app.appendChild(list);

  let apiBase = null;
  let claims = {};
  let loading = false;
  const editing = new Set();

  function trimSlash(url) {
    return typeof url === "string" ? url.replace(/\/+$/, "") : "";
  }

  function slotIds() {
    return slots.map((slot) => slot.id).filter(Boolean);
  }

  function setStatus(message, isError) {
    status.textContent = message || "";
    status.hidden = !message;
    status.classList.toggle("error", !!isError);
  }

  function requestErrorMessage(error, fallback) {
    if (error instanceof TypeError) return fallback;
    return (error && error.message) || fallback;
  }

  async function fetchJson(url, options) {
    const response = await fetch(url, options);
    let data = null;
    try {
      data = await response.json();
    } catch (e) {
      data = null;
    }
    if (!response.ok) {
      throw new Error((data && data.error) || "The booking request failed.");
    }
    return data || {};
  }

  async function chooseApiBase() {
    const configured = trimSlash(booking.apiBase);
    const localPage = window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (!localPage) return configured;

    const localBase = "http://localhost:8787";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 700);
    try {
      const response = await fetch(localBase + "/api/health", {
        cache: "no-store",
        signal: controller.signal
      });
      if (response.ok) return localBase;
    } catch (e) {
      // Fall back to the deployed API when the local API is not running.
    } finally {
      clearTimeout(timer);
    }
    return configured;
  }

  function renderSlots() {
    list.textContent = "";

    slots.forEach((slot) => {
      const claim = claims[slot.id] || null;
      const item = el("li", "booking-slot");

      const slotHead = el("div", "booking-slot-head");
      const titleWrap = el("div", "booking-title-wrap");
      titleWrap.appendChild(el("h2", null,
        (slot.date || "Date") + (slot.day ? " · " + slot.day : "")));
      if (slot.area) {
        titleWrap.appendChild(el("p", "booking-area", slot.area));
      }
      slotHead.appendChild(titleWrap);

      const meta = el("div", "booking-meta");
      meta.appendChild(el("span", "booking-time", slot.time || "Time TBD"));
      meta.appendChild(el("span", "badge", claim ? "booked" : "open"));
      slotHead.appendChild(meta);
      item.appendChild(slotHead);

      if (claim && !editing.has(slot.id)) {
        const summary = el("div", "booking-claimed");
        summary.appendChild(el("p", "booking-person", claim.name));
        if (claim.note) {
          summary.appendChild(el("p", "booking-note", claim.note));
        }

        const actions = el("div", "booking-actions");
        const editButton = el("button", "booking-button secondary", "Edit");
        editButton.type = "button";
        editButton.addEventListener("click", () => {
          editing.add(slot.id);
          renderSlots();
        });
        actions.appendChild(editButton);

        const clearButton = el("button", "booking-button danger", "Clear");
        clearButton.type = "button";
        clearButton.addEventListener("click", () => clearSlot(slot.id));
        actions.appendChild(clearButton);
        summary.appendChild(actions);
        item.appendChild(summary);
      } else if (!claim && !editing.has(slot.id)) {
        const actions = el("div", "booking-actions booking-open-actions");
        const claimButton = el("button", "booking-button primary", "Claim slot");
        claimButton.type = "button";
        claimButton.addEventListener("click", () => {
          editing.add(slot.id);
          renderSlots();
        });
        actions.appendChild(claimButton);
        item.appendChild(actions);
      } else {
        item.appendChild(bookingForm(slot, claim));
      }

      list.appendChild(item);
    });
  }

  function bookingForm(slot, claim) {
    const form = el("form", "booking-form");

    const nameLabel = el("label", "booking-field");
    nameLabel.appendChild(el("span", null, "Name"));
    const nameInput = el("input");
    nameInput.type = "text";
    nameInput.name = "name";
    nameInput.required = true;
    nameInput.maxLength = 40;
    nameInput.autocomplete = "name";
    nameInput.placeholder = "First name";
    if (claim && claim.name) nameInput.value = claim.name;
    nameLabel.appendChild(nameInput);
    form.appendChild(nameLabel);

    const noteLabel = el("label", "booking-field");
    noteLabel.appendChild(el("span", null, "Note"));
    const noteInput = el("input");
    noteInput.type = "text";
    noteInput.name = "note";
    noteInput.maxLength = 120;
    noteInput.placeholder = "Time preference or contact";
    if (claim && claim.note) noteInput.value = claim.note;
    noteLabel.appendChild(noteInput);
    form.appendChild(noteLabel);

    const actions = el("div", "booking-actions");
    const saveButton = el("button", "booking-button primary",
      claim ? "Save" : "Claim slot");
    saveButton.type = "submit";
    actions.appendChild(saveButton);

    if (editing.has(slot.id)) {
      const cancelButton = el("button", "booking-button secondary", "Cancel");
      cancelButton.type = "button";
      cancelButton.addEventListener("click", () => {
        editing.delete(slot.id);
        renderSlots();
      });
      actions.appendChild(cancelButton);
    }

    form.appendChild(actions);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      saveSlot(slot.id, nameInput.value, noteInput.value, saveButton);
    });
    return form;
  }

  async function loadBookings(message) {
    if (!apiBase) apiBase = await chooseApiBase();
    if (!apiBase) throw new Error("The booking API address is missing.");

    const ids = encodeURIComponent(slotIds().join(","));
    const data = await fetchJson(apiBase + "/api/bookings?ids=" + ids, {
      cache: "no-store"
    });
    claims = data.claims || {};
    renderSlots();
    setStatus(message || "");
  }

  async function refreshBookings(message) {
    if (loading) return;
    loading = true;
    refreshButton.disabled = true;
    try {
      await loadBookings(message);
    } catch (error) {
      renderSlots();
      setStatus(requestErrorMessage(error,
        "Could not load bookings. Check your connection and refresh."), true);
    } finally {
      loading = false;
      refreshButton.disabled = false;
    }
  }

  async function saveSlot(id, name, note, button) {
    if (!apiBase) apiBase = await chooseApiBase();
    if (!name.trim()) {
      setStatus("Add a name before claiming a slot.", true);
      return;
    }

    button.disabled = true;
    try {
      await fetchJson(apiBase + "/api/bookings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, note })
      });
      editing.delete(id);
      await loadBookings("Saved.");
    } catch (error) {
      setStatus(requestErrorMessage(error,
        "Could not save the slot. Check your connection and try again."), true);
    } finally {
      button.disabled = false;
    }
  }

  async function clearSlot(id) {
    if (!window.confirm("Clear this claimed slot?")) return;
    if (!apiBase) apiBase = await chooseApiBase();

    try {
      await fetchJson(apiBase + "/api/bookings", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      editing.delete(id);
      await loadBookings("Cleared.");
    } catch (error) {
      setStatus(requestErrorMessage(error,
        "Could not clear the slot. Check your connection and try again."), true);
    }
  }

  refreshButton.addEventListener("click", () => refreshBookings("Updated."));
  setStatus("Loading bookings…");
  refreshBookings("");
  revealStagger();
})();
