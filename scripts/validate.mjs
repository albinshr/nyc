import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const requiredFiles = [
  "index.html",
  "days.html",
  "ideas.html",
  "packing.html",
  "booking.html",
  "jobs.html",
  "data.js",
  "jobs-data.js",
  "styles.css",
  "css/home.css",
  "css/days.css",
  "css/ideas.css",
  "css/packing.css",
  "css/booking.css",
  "css/jobs.css",
  "js/home.js",
  "js/days.js",
  "js/ideas.js",
  "js/packing.js",
  "js/booking.js",
  "js/jobs.js",
  "js/movable.js",
  "api/worker/index.js"
];

const htmlFiles = ["index.html", "days.html", "ideas.html", "packing.html", "booking.html", "jobs.html"];
const pageScripts = ["js/home.js", "js/days.js", "js/ideas.js", "js/packing.js", "js/booking.js", "js/jobs.js", "js/movable.js"];
const requiredTripKeys = [
  "title",
  "dates",
  "route",
  "confirmation",
  "lodging",
  "flights",
  "cost",
  "days",
  "ideas",
  "booking",
  "sideTrips",
  "packing"
];
const requiredBookingSlotFields = ["id", "date", "day", "time", "area"];
const requiredJobFields = ["id", "name", "priority", "wave", "field", "location", "why", "url"];
const requiredDayFields = [
  "iso",
  "date",
  "day",
  "base",
  "stay",
  "theme",
  "notes",
  "checklist"
];

let localReferenceCount = 0;

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFile(relativePath) {
  try {
    return fs.statSync(path.join(root, relativePath)).isFile();
  } catch {
    return false;
  }
}

function readRepoFile(relativePath) {
  try {
    return fs.readFileSync(path.join(root, relativePath), "utf8");
  } catch (error) {
    errors.push(`Unable to read ${relativePath}: ${errorMessage(error)}`);
    return null;
  }
}

function validateRequiredFiles() {
  for (const relativePath of requiredFiles) {
    const absolutePath = path.join(root, relativePath);
    if (!fs.existsSync(absolutePath)) {
      errors.push(`Missing required file: ${relativePath}`);
    } else if (!fs.statSync(absolutePath).isFile()) {
      errors.push(`Required path is not a file: ${relativePath}`);
    }
  }
}

function validateWorkerSlots(trip) {
  if (!isRecord(trip.booking) || !Array.isArray(trip.booking.slots)) return;

  const source = readRepoFile("api/worker/index.js");
  if (source === null) return;

  const match = source.match(/const ALLOWED_SLOT_IDS = new Set\(\[([\s\S]*?)\]\);/);
  if (!match) {
    errors.push("api/worker/index.js: missing ALLOWED_SLOT_IDS set");
    return;
  }

  const workerIds = Array.from(match[1].matchAll(/"([^"]+)"/g), (item) => item[1]).sort();
  const dataIds = trip.booking.slots.map((slot) => slot && slot.id).filter(Boolean).sort();
  const missingInWorker = dataIds.filter((id) => !workerIds.includes(id));
  const extraInWorker = workerIds.filter((id) => !dataIds.includes(id));

  if (missingInWorker.length) {
    errors.push(`api/worker/index.js: ALLOWED_SLOT_IDS is missing ${missingInWorker.join(", ")}`);
  }
  if (extraInWorker.length) {
    errors.push(`api/worker/index.js: ALLOWED_SLOT_IDS has unknown ids ${extraInWorker.join(", ")}`);
  }
}

function validateData() {
  if (!isFile("data.js")) return;

  const source = readRepoFile("data.js");
  if (source === null) return;

  let trip;
  try {
    trip = vm.runInNewContext(`${source}\nTRIP`, Object.create(null), {
      filename: "data.js",
      timeout: 1000
    });
  } catch (error) {
    errors.push(`data.js must evaluate and expose a global lexical TRIP: ${errorMessage(error)}`);
    return;
  }

  if (!isRecord(trip)) {
    errors.push("data.js: TRIP must evaluate to an object");
    return;
  }

  for (const key of requiredTripKeys) {
    if (!(key in trip) || trip[key] === undefined) {
      errors.push(`data.js: missing required top-level key "${key}"`);
    }
  }

  for (const key of ["flights", "days", "ideas", "sideTrips"]) {
    if (key in trip && trip[key] !== undefined && !Array.isArray(trip[key])) {
      errors.push(`data.js: "${key}" must be an array`);
    }
  }

  if ("dates" in trip && trip.dates !== undefined) {
    if (!isRecord(trip.dates)) {
      errors.push("data.js: \"dates\" must be an object");
    } else {
      const countdownTarget = trip.dates.countdownTarget;
      if (typeof countdownTarget !== "string" || Number.isNaN(Date.parse(countdownTarget))) {
        errors.push("data.js: dates.countdownTarget must be a date string that Date.parse understands");
      }
    }
  }

  if ("booking" in trip && trip.booking !== undefined) {
    if (!isRecord(trip.booking)) {
      errors.push("data.js: \"booking\" must be an object");
    } else {
      if (typeof trip.booking.apiBase !== "string" || !trip.booking.apiBase.startsWith("https://")) {
        errors.push("data.js: booking.apiBase must be an https URL string");
      }
      if (!Array.isArray(trip.booking.slots)) {
        errors.push("data.js: booking.slots must be an array");
      } else {
        const slotIds = new Set();
        trip.booking.slots.forEach((slot, slotIndex) => {
          const label = `data.js: booking.slots[${slotIndex}]`;
          if (!isRecord(slot)) {
            errors.push(`${label} must be an object`);
            return;
          }
          for (const field of requiredBookingSlotFields) {
            if (typeof slot[field] !== "string" || slot[field].trim() === "") {
              errors.push(`${label}.${field} must be a non-empty string`);
            }
          }
          if (typeof slot.id === "string") {
            if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(slot.id)) {
              errors.push(`${label}.id must use lowercase letters, numbers, and hyphens`);
            }
            if (slotIds.has(slot.id)) {
              errors.push(`${label}.id duplicates an earlier slot id`);
            }
            slotIds.add(slot.id);
          }
        });
      }
    }
  }

  validateWorkerSlots(trip);

  if ("packing" in trip && trip.packing !== undefined) {
    if (!isRecord(trip.packing)) {
      errors.push("data.js: \"packing\" must be an object");
    } else if (!Array.isArray(trip.packing.groups) || trip.packing.groups.length === 0) {
      errors.push("data.js: packing.groups must be a non-empty array");
    } else {
      const packItemIds = new Set();
      trip.packing.groups.forEach((group, groupIndex) => {
        const gLabel = `data.js: packing.groups[${groupIndex}]`;
        if (!isRecord(group)) {
          errors.push(`${gLabel} must be an object`);
          return;
        }
        if (typeof group.label !== "string" || group.label.trim() === "") {
          errors.push(`${gLabel}.label must be a non-empty string`);
        }
        if (!Array.isArray(group.items) || group.items.length === 0) {
          errors.push(`${gLabel}.items must be a non-empty array`);
          return;
        }
        group.items.forEach((entry, itemIndex) => {
          const iLabel = `${gLabel}.items[${itemIndex}]`;
          if (!isRecord(entry)) {
            errors.push(`${iLabel} must be an object`);
            return;
          }
          if (typeof entry.id !== "string" || entry.id.trim() === "") {
            errors.push(`${iLabel}.id must be a non-empty string`);
          } else {
            if (packItemIds.has(entry.id)) errors.push(`${iLabel}.id duplicates an earlier item id`);
            packItemIds.add(entry.id);
          }
          if (typeof entry.item !== "string" || entry.item.trim() === "") {
            errors.push(`${iLabel}.item must be a non-empty string`);
          }
        });
      });
    }
  }

  if (!Array.isArray(trip.days)) return;

  trip.days.forEach((day, index) => {
    const label = `data.js: days[${index}]`;
    if (!isRecord(day)) {
      errors.push(`${label} must be an object`);
      return;
    }

    for (const field of requiredDayFields) {
      if (!(field in day) || day[field] === undefined) {
        errors.push(`${label} is missing required field "${field}"`);
      }
    }

    if ("checklist" in day && day.checklist !== undefined) {
      if (!Array.isArray(day.checklist)) {
        errors.push(`${label}.checklist must be an array`);
      } else {
        day.checklist.forEach((item, itemIndex) => {
          const itemLabel = `${label}.checklist[${itemIndex}]`;
          if (!isRecord(item)) {
            errors.push(`${itemLabel} must be an object`);
            return;
          }
          if (typeof item.task !== "string" || item.task.trim() === "") {
            errors.push(`${itemLabel}.task must be a non-empty string`);
          }
          if ("t" in item && item.t !== null && typeof item.t !== "string") {
            errors.push(`${itemLabel}.t must be a string or null`);
          }
          if ("must" in item && item.must !== undefined && typeof item.must !== "boolean") {
            errors.push(`${itemLabel}.must must be a boolean when present`);
          }
        });
      }
    }
  });
}


function validateJobsData() {
  if (!isFile("jobs-data.js")) return;

  const source = readRepoFile("jobs-data.js");
  if (source === null) return;

  let jobs;
  try {
    jobs = vm.runInNewContext(`${source}\nJOB_TARGETS`, Object.create(null), {
      filename: "jobs-data.js",
      timeout: 1000
    });
  } catch (error) {
    errors.push(`jobs-data.js must evaluate and expose a global lexical JOB_TARGETS: ${errorMessage(error)}`);
    return;
  }

  if (!isRecord(jobs)) {
    errors.push("jobs-data.js: JOB_TARGETS must evaluate to an object");
    return;
  }

  for (const key of ["updated", "audience", "note"]) {
    if (typeof jobs[key] !== "string" || jobs[key].trim() === "") {
      errors.push(`jobs-data.js: "${key}" must be a non-empty string`);
    }
  }

  if (!Array.isArray(jobs.waves) || jobs.waves.length === 0) {
    errors.push("jobs-data.js: waves must be a non-empty array");
    return;
  }

  const waveIds = new Set();
  jobs.waves.forEach((wave, index) => {
    const label = `jobs-data.js: waves[${index}]`;
    if (!isRecord(wave)) {
      errors.push(`${label} must be an object`);
      return;
    }
    for (const field of ["id", "label", "window", "note"]) {
      if (typeof wave[field] !== "string" || wave[field].trim() === "") {
        errors.push(`${label}.${field} must be a non-empty string`);
      }
    }
    if (typeof wave.id === "string") {
      if (waveIds.has(wave.id)) errors.push(`${label}.id duplicates an earlier wave id`);
      waveIds.add(wave.id);
    }
  });

  if (!Array.isArray(jobs.companies) || jobs.companies.length === 0) {
    errors.push("jobs-data.js: companies must be a non-empty array");
    return;
  }

  const companyIds = new Set();
  const companyNames = new Set();
  jobs.companies.forEach((company, index) => {
    const label = `jobs-data.js: companies[${index}]`;
    if (!isRecord(company)) {
      errors.push(`${label} must be an object`);
      return;
    }

    for (const field of requiredJobFields) {
      if (typeof company[field] !== "string" || company[field].trim() === "") {
        errors.push(`${label}.${field} must be a non-empty string`);
      }
    }

    if (typeof company.id === "string") {
      if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(company.id)) {
        errors.push(`${label}.id must use lowercase letters, numbers, and hyphens`);
      }
      if (companyIds.has(company.id)) errors.push(`${label}.id duplicates an earlier company id`);
      companyIds.add(company.id);
    }

    if (typeof company.name === "string") {
      if (companyNames.has(company.name)) errors.push(`${label}.name duplicates an earlier company`);
      companyNames.add(company.name);
    }

    if (!["P0", "P1", "P2"].includes(company.priority)) {
      errors.push(`${label}.priority must be P0, P1, or P2`);
    }
    if (!["wave1", "wave2", "wave3"].includes(company.wave)) {
      errors.push(`${label}.wave must be wave1, wave2, or wave3`);
    } else if (!waveIds.has(company.wave)) {
      errors.push(`${label}.wave must match a wave id`);
    }
    if (typeof company.url === "string" && !company.url.startsWith("https://")) {
      errors.push(`${label}.url must be an https URL`);
    }
  });

  for (const waveId of ["wave1", "wave2", "wave3"]) {
    if (!jobs.companies.some((company) => isRecord(company) && company.wave === waveId)) {
      errors.push(`jobs-data.js: no companies assigned to ${waveId}`);
    }
  }
}

function attributeReferences(html) {
  const withoutComments = html.replace(/<!--[\s\S]*?-->/g, "");
  const references = [];
  const tagPattern = /<\s*([A-Za-z][\w:-]*)\b([^<>]*)>/g;
  const attributePattern = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;

  for (const tagMatch of withoutComments.matchAll(tagPattern)) {
    const tagName = tagMatch[1].toLowerCase();
    const attributeText = tagMatch[2];

    for (const attributeMatch of attributeText.matchAll(attributePattern)) {
      const attributeName = attributeMatch[1].toLowerCase();
      if (attributeName !== "href" && attributeName !== "src") continue;

      references.push({
        tag: tagName,
        attribute: attributeName,
        value: attributeMatch[2] ?? attributeMatch[3] ?? attributeMatch[4] ?? ""
      });
    }
  }

  return references;
}

function stripQueryAndFragment(value) {
  const queryIndex = value.indexOf("?");
  const fragmentIndex = value.indexOf("#");
  let end = value.length;

  if (queryIndex !== -1) end = Math.min(end, queryIndex);
  if (fragmentIndex !== -1) end = Math.min(end, fragmentIndex);

  return value.slice(0, end);
}

function referenceKind(decodedPath) {
  const lowercasePath = decodedPath.toLowerCase();
  if (lowercasePath.endsWith(".css")) return "stylesheet";
  if (lowercasePath.endsWith(".js")) return "script";
  return "local reference";
}

function validateReference(htmlFile, reference) {
  const rawValue = reference.value.trim();
  if (!rawValue || rawValue.startsWith("#") || rawValue.startsWith("?")) return;

  const lowercaseValue = rawValue.toLowerCase();
  const location = `${htmlFile}: <${reference.tag}> ${reference.attribute}`;

  if (
    lowercaseValue.startsWith("http://") ||
    lowercaseValue.startsWith("https://") ||
    lowercaseValue.startsWith("//")
  ) {
    errors.push(`${location} uses an external http(s) asset: ${rawValue}`);
    return;
  }

  const schemeMatch = rawValue.match(/^([A-Za-z][A-Za-z\d+.-]*):/);
  if (schemeMatch) {
    const scheme = schemeMatch[1].toLowerCase();
    if (scheme === "mailto" || scheme === "tel" || scheme === "data") return;
    errors.push(`${location} uses unsupported URL scheme "${scheme}:" in ${rawValue}`);
    return;
  }

  const localPath = stripQueryAndFragment(rawValue);
  if (!localPath) return;

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(localPath);
  } catch {
    errors.push(`${location} has invalid percent encoding: ${rawValue}`);
    return;
  }

  if (decodedPath.includes("\0")) {
    errors.push(`${location} contains a null byte: ${rawValue}`);
    return;
  }

  const htmlDirectory = path.dirname(path.join(root, htmlFile));
  const target = decodedPath.startsWith("/")
    ? path.resolve(root, decodedPath.slice(1))
    : path.resolve(htmlDirectory, decodedPath);
  const repositoryRelativeTarget = path.relative(root, target);

  if (
    repositoryRelativeTarget === ".." ||
    repositoryRelativeTarget.startsWith(`..${path.sep}`) ||
    path.isAbsolute(repositoryRelativeTarget)
  ) {
    errors.push(`${location} resolves outside the repository: ${rawValue}`);
    return;
  }

  localReferenceCount += 1;

  if (!fs.existsSync(target)) {
    errors.push(
      `${location} references a missing ${referenceKind(decodedPath)}: ${rawValue} (expected ${repositoryRelativeTarget})`
    );
    return;
  }

  const targetStat = fs.statSync(target);
  if (targetStat.isDirectory()) {
    if (!fs.existsSync(path.join(target, "index.html"))) {
      errors.push(`${location} resolves to a directory without index.html: ${rawValue}`);
    }
  } else if (!targetStat.isFile()) {
    errors.push(`${location} does not resolve to a regular file: ${rawValue}`);
  }
}

function validateHtmlFiles() {
  for (const htmlFile of htmlFiles) {
    if (!isFile(htmlFile)) continue;

    const source = readRepoFile(htmlFile);
    if (source === null) continue;

    for (const reference of attributeReferences(source)) {
      validateReference(htmlFile, reference);
    }
  }
}

function validatePageScripts() {
  for (const scriptFile of pageScripts) {
    if (!isFile(scriptFile)) continue;

    const source = readRepoFile(scriptFile);
    if (source === null) continue;

    try {
      new vm.Script(source, { filename: scriptFile });
    } catch (error) {
      errors.push(`${scriptFile}: JavaScript syntax error: ${errorMessage(error)}`);
    }

    if (source.includes("innerHTML")) {
      errors.push(`${scriptFile}: uses innerHTML; render with createElement and textContent instead`);
    }
  }
}

function validateReadme() {
  if (!isFile("README.md")) {
    errors.push("Missing required file: README.md (it must mention TRACKING.md)");
    return;
  }

  const source = readRepoFile("README.md");
  if (source !== null && !source.includes("TRACKING.md")) {
    errors.push("README.md must mention TRACKING.md");
  }
}

validateRequiredFiles();
validateData();
validateJobsData();
validateHtmlFiles();
validatePageScripts();
validateReadme();

if (errors.length > 0) {
  console.error(`Static site validation failed with ${errors.length} problem${errors.length === 1 ? "" : "s"}:`);
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

console.log(
  `Static site validation passed: ${requiredFiles.length} required files, ${localReferenceCount} local HTML references, data contracts OK.`
);
