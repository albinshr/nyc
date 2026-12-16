const STATIC_ORIGIN = "https://albinshr.github.io";
const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const MAX_IDS = 30;
const MAX_BODY_BYTES = 2048;
const ALLOWED_SLOT_IDS = new Set([
  "jan1-evening",
  "jan2-evening",
  "jan3-evening",
  "jan4-evening",
  "jan5-afternoon",
  "jan5-evening"
]);

function keyFor(id) {
  return "booking:" + id;
}

function validId(id) {
  return typeof id === "string" && ALLOWED_SLOT_IDS.has(id);
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allowed = origin === STATIC_ORIGIN || LOCAL_ORIGIN.test(origin);
  const headers = {
    "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
  if (allowed) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(request, status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders(request),
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function readJson(request) {
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > MAX_BODY_BYTES) {
    return { error: "Request body is too large." };
  }
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return { error: "Request body is too large." };
    }
    return { body: JSON.parse(text) };
  } catch {
    return { error: "Request body must be JSON." };
  }
}

function publicClaim(value) {
  if (!value || typeof value !== "object") return null;
  return {
    name: typeof value.name === "string" ? value.name : "",
    note: typeof value.note === "string" ? value.note : "",
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : null
  };
}

function idsFromUrl(url) {
  const raw = url.searchParams.get("ids") || "";
  const ids = [];
  for (const part of raw.split(",")) {
    const id = part.trim();
    if (validId(id) && !ids.includes(id)) ids.push(id);
  }
  return ids.slice(0, MAX_IDS);
}

async function listBookings(request, env, url) {
  const ids = idsFromUrl(url);
  if (!ids.length) {
    return json(request, 400, { error: "Pass at least one valid slot id in ids." });
  }

  const entries = await Promise.all(ids.map(async (id) => {
    const value = await env.BOOKINGS.get(keyFor(id), "json");
    return [id, publicClaim(value)];
  }));

  return json(request, 200, { claims: Object.fromEntries(entries) });
}

async function saveBooking(request, env) {
  const parsed = await readJson(request);
  if (parsed.error) return json(request, 400, { error: parsed.error });

  const id = parsed.body && parsed.body.id;
  if (!validId(id)) {
    return json(request, 400, { error: "A valid slot id is required." });
  }

  const name = cleanText(parsed.body.name, 40);
  const note = cleanText(parsed.body.note, 120);
  if (!name) {
    return json(request, 400, { error: "Name is required." });
  }

  const claim = {
    name,
    note,
    updatedAt: new Date().toISOString()
  };
  await env.BOOKINGS.put(keyFor(id), JSON.stringify(claim));
  return json(request, 200, { claim });
}

async function deleteBooking(request, env) {
  const parsed = await readJson(request);
  if (parsed.error) return json(request, 400, { error: parsed.error });

  const id = parsed.body && parsed.body.id;
  if (!validId(id)) {
    return json(request, 400, { error: "A valid slot id is required." });
  }

  await env.BOOKINGS.delete(keyFor(id));
  return json(request, 200, { deleted: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (!env.BOOKINGS) {
      return json(request, 500, { error: "Booking storage is not configured." });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json(request, 200, { ok: true });
    }

    if (url.pathname === "/api/bookings" && request.method === "GET") {
      return listBookings(request, env, url);
    }

    if (url.pathname === "/api/bookings" && request.method === "PUT") {
      return saveBooking(request, env);
    }

    if (url.pathname === "/api/bookings" && request.method === "DELETE") {
      return deleteBooking(request, env);
    }

    return json(request, 404, { error: "Not found." });
  }
};
