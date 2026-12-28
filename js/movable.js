/* Shared move helper — pointer dragging plus keyboard reordering for
   local-only planner UI. Pages keep ownership of state; this helper only
   reports the requested move. */
window.NYCMove = (() => {
  "use strict";

  function closestInside(root, node, selector) {
    const match = node && node.closest ? node.closest(selector) : null;
    return match && root.contains(match) ? match : null;
  }

  function laneId(lane) {
    return lane ? lane.getAttribute("data-move-lane") || "" : "";
  }

  function attach(root, options) {
    if (!root || !options || typeof options.onMove !== "function") return;

    const itemSelector = options.itemSelector || "[data-move-id]";
    const laneSelector = options.laneSelector || "[data-move-lane]";
    const handleSelector = options.handleSelector || ".move-handle";
    const onMove = options.onMove;

    let drag = null;
    let suppressClick = false;
    let indicator = null;

    function itemsIn(lane, except) {
      return Array.from(lane.querySelectorAll(itemSelector))
        .filter((item) => item !== except);
    }

    function ensureIndicator() {
      if (indicator) return indicator;
      indicator = document.createElement("div");
      indicator.className = "drop-indicator";
      indicator.hidden = true;
      document.body.appendChild(indicator);
      return indicator;
    }

    function hideIndicator() {
      if (indicator) indicator.hidden = true;
    }

    function laneAtPoint(x, y) {
      const under = document.elementFromPoint(x, y);
      const direct = closestInside(root, under, laneSelector);
      if (direct) return direct;

      const lanes = Array.from(root.querySelectorAll(laneSelector));
      for (const lane of lanes) {
        const rect = lane.getBoundingClientRect();
        if (x >= rect.left - 8 && x <= rect.right + 8 &&
          y >= rect.top - 8 && y <= rect.bottom + 8) {
          return lane;
        }
      }
      return null;
    }

    function targetAt(x, y) {
      const lane = laneAtPoint(x, y);
      if (!lane) return null;

      const items = itemsIn(lane, drag.item);
      let before = null;
      for (const item of items) {
        const rect = item.getBoundingClientRect();
        if (y < rect.top + rect.height / 2) {
          before = item;
          break;
        }
      }

      return {
        lane,
        beforeId: before ? before.getAttribute("data-move-id") : null
      };
    }

    function showIndicator(target) {
      const line = ensureIndicator();
      const laneRect = target.lane.getBoundingClientRect();
      let y = laneRect.top + 8;

      if (target.beforeId) {
        const before = target.lane.querySelector(
          itemSelector + "[data-move-id=\"" + CSS.escape(target.beforeId) + "\"]");
        if (before) y = before.getBoundingClientRect().top;
      } else {
        const items = itemsIn(target.lane, drag.item);
        if (items.length) {
          const last = items[items.length - 1].getBoundingClientRect();
          y = last.bottom;
        } else {
          y = laneRect.top + Math.min(28, laneRect.height / 2);
        }
      }

      line.style.left = laneRect.left + 6 + "px";
      line.style.width = Math.max(0, laneRect.width - 12) + "px";
      line.style.top = y - 1 + "px";
      line.hidden = false;
    }

    function activateDrag(event) {
      const rect = drag.item.getBoundingClientRect();
      const ghost = drag.item.cloneNode(true);
      ghost.removeAttribute("id");
      ghost.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
      ghost.querySelectorAll("a, button, input, select, textarea, label")
        .forEach((node) => { node.tabIndex = -1; });
      ghost.classList.add("drag-ghost");
      ghost.setAttribute("aria-hidden", "true");
      ghost.style.width = rect.width + "px";
      ghost.style.left = rect.left + "px";
      ghost.style.top = rect.top + "px";
      document.body.appendChild(ghost);

      drag.active = true;
      drag.ghost = ghost;
      drag.item.classList.add("drag-source");
      document.body.classList.add("move-dragging");
      updateGhost(event);
    }

    function updateGhost(event) {
      if (!drag.ghost) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      drag.ghost.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0)";
    }

    function cleanupDrag() {
      if (!drag) return;
      if (drag.ghost) drag.ghost.remove();
      if (drag.item) drag.item.classList.remove("drag-source");
      document.body.classList.remove("move-dragging");
      hideIndicator();
      drag = null;
    }

    function onPointerDown(event) {
      if (event.button != null && event.button !== 0) return;
      const handle = closestInside(root, event.target, handleSelector);
      if (!handle) return;
      const item = closestInside(root, handle, itemSelector);
      if (!item) return;
      const lane = closestInside(root, item, laneSelector);
      if (!lane) return;

      drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        item,
        fromLane: laneId(lane),
        active: false,
        ghost: null,
        target: null
      };

      if (handle.setPointerCapture) {
        try { handle.setPointerCapture(event.pointerId); } catch (e) { /* no-op */ }
      }
    }

    function onPointerMove(event) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const distance = Math.hypot(
        event.clientX - drag.startX,
        event.clientY - drag.startY
      );
      if (!drag.active && distance < 6) return;
      if (!drag.active) activateDrag(event);

      event.preventDefault();
      updateGhost(event);
      drag.target = targetAt(event.clientX, event.clientY);
      if (drag.target) showIndicator(drag.target);
      else hideIndicator();
    }

    function onPointerEnd(event) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const wasActive = drag.active;
      const target = drag.target;
      const detail = {
        id: drag.item.getAttribute("data-move-id"),
        fromLane: drag.fromLane,
        toLane: target ? laneId(target.lane) : null,
        beforeId: target ? target.beforeId : null
      };
      cleanupDrag();

      if (wasActive) {
        suppressClick = true;
        if (detail.toLane) onMove(detail);
      }
    }

    function moveWithKeyboard(event) {
      const handle = closestInside(root, event.target, handleSelector);
      if (!handle) return;
      const item = closestInside(root, handle, itemSelector);
      if (!item) return;
      const lane = closestInside(root, item, laneSelector);
      if (!lane) return;

      const key = event.key;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(key) === -1) {
        return;
      }
      event.preventDefault();

      const lanes = Array.from(root.querySelectorAll(laneSelector));
      const laneIndex = lanes.indexOf(lane);
      const items = itemsIn(lane);
      const index = items.indexOf(item);
      let targetLane = lane;
      let beforeId = null;

      if (key === "ArrowUp" && index > 0) {
        beforeId = items[index - 1].getAttribute("data-move-id");
      } else if (key === "ArrowDown" && index >= 0 && index < items.length - 1) {
        beforeId = index + 2 < items.length
          ? items[index + 2].getAttribute("data-move-id")
          : null;
      } else if (key === "ArrowLeft" && laneIndex > 0) {
        targetLane = lanes[laneIndex - 1];
      } else if (key === "ArrowRight" && laneIndex >= 0 && laneIndex < lanes.length - 1) {
        targetLane = lanes[laneIndex + 1];
      } else {
        return;
      }

      onMove({
        id: item.getAttribute("data-move-id"),
        fromLane: laneId(lane),
        toLane: laneId(targetLane),
        beforeId
      });

      requestAnimationFrame(() => {
        const moved = root.querySelector(
          itemSelector + "[data-move-id=\"" + CSS.escape(item.getAttribute("data-move-id")) + "\"] " + handleSelector);
        if (moved) moved.focus();
      });
    }

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", onPointerEnd);
    root.addEventListener("pointercancel", onPointerEnd);
    root.addEventListener("keydown", moveWithKeyboard);
    root.addEventListener("click", (event) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);
  }

  return { attach };
})();
