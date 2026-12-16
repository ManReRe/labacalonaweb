#!/usr/bin/env node
// Pulls the current opening hours, rating and review count from the Google
// Business Profile listing (via the Places API New) and overwrites
// src/data/opening-hours.json and src/data/google-rating.json if they differ.
// Any API failure must fail the run: it used to exit 0, which hid problems. Run on a schedule by
// .github/workflows/sync-opening-hours.yml — never called from the site
// itself (server-side only, uses a key that must NOT carry the PUBLIC_
// prefix so it never ships to the browser).
//
// Google Business Profile is always the source of truth here (client's
// explicit call, 2026-08-30), including when it reports different hours on
// different days — La Bacalona genuinely does open earlier some days than
// others. Days sharing identical hours are grouped together, both for the
// JSON-LD (an array of OpeningHoursSpecification, one per group — see
// Layout.astro) and for the human-readable display string.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOURS_PATH = fileURLToPath(new URL('../src/data/opening-hours.json', import.meta.url));
const RATING_PATH = fileURLToPath(new URL('../src/data/google-rating.json', import.meta.url));
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEK_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAY_LABEL = {
  es: {
    Monday: 'lunes',
    Tuesday: 'martes',
    Wednesday: 'miércoles',
    Thursday: 'jueves',
    Friday: 'viernes',
    Saturday: 'sábado',
    Sunday: 'domingo',
  },
  en: {
    Monday: 'Monday',
    Tuesday: 'Tuesday',
    Wednesday: 'Wednesday',
    Thursday: 'Thursday',
    Friday: 'Friday',
    Saturday: 'Saturday',
    Sunday: 'Sunday',
  },
};

function setOutput(name, value) {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (outputFile) writeFileSync(outputFile, `${name}=${value}\n`, { flag: 'a' });
}

function format24(hour, minute) {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

function format12(time) {
  const [hour, minute] = time.split(':').map(Number);
  const period = hour < 12 ? 'AM' : 'PM';
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:${String(minute).padStart(2, '0')} ${period}`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// ['Monday', 'Friday', 'Saturday'] -> 'lunes, viernes y sábado' (es) / 'Monday, Friday and Saturday' (en)
function joinDayNames(days, locale) {
  const names = days.map((day) => DAY_LABEL[locale][day]);
  const and = locale === 'es' ? 'y' : 'and';
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(', ')} ${and} ${names[names.length - 1]}`;
}

function buildDisplay(groups, locale) {
  if (groups.length === 1 && groups[0].days.length === 7) {
    const { opens, closes } = groups[0];
    return locale === 'es'
      ? `Todos los días, ${opens} – ${closes}`
      : `Every day, ${format12(opens)} – ${format12(closes)}`;
  }
  // One line per group — a single long sentence wraps badly in narrow
  // columns (footer, contact page sidebar), especially with 3+ groups.
  return groups
    .map((group) => {
      const dayList = capitalize(joinDayNames(group.days, locale));
      const hours =
        locale === 'es'
          ? `${group.opens} – ${group.closes}`
          : `${format12(group.opens)} – ${format12(group.closes)}`;
      return `${dayList}: ${hours}`;
    })
    .join('\n');
}

// Returns null if the listing has no usable hours.
function parseHours(data) {
  const periods = data.regularOpeningHours?.periods ?? [];

  // One entry per day the place opens: { Monday: { opens: '12:00', closes: '00:00' }, ... }.
  const byDay = new Map();
  for (const period of periods) {
    if (!period.open || !period.close) continue;
    byDay.set(DAY_NAMES[period.open.day], {
      opens: format24(period.open.hour, period.open.minute),
      closes: format24(period.close.hour, period.close.minute),
    });
  }

  if (byDay.size === 0) return null;

  // Group consecutive-or-not days that share identical hours, in week order.
  const groups = [];
  const groupBySignature = new Map();
  for (const day of WEEK_ORDER) {
    const hours = byDay.get(day);
    if (!hours) continue; // Not open that day — simply omitted from the JSON-LD.
    const signature = `${hours.opens}-${hours.closes}`;
    let group = groupBySignature.get(signature);
    if (!group) {
      group = { days: [], opens: hours.opens, closes: hours.closes };
      groupBySignature.set(signature, group);
      groups.push(group);
    }
    group.days.push(day);
  }

  return {
    groups,
    display: {
      es: buildDisplay(groups, 'es'),
      en: buildDisplay(groups, 'en'),
    },
  };
}

// Returns null if the listing has no usable rating.
function parseRating(data) {
  const { rating: value, userRatingCount: count } = data;
  if (typeof value !== 'number' || typeof count !== 'number') return null;
  return { value, count };
}

// Returns true if the file had to be rewritten.
function updateJson(path, next) {
  const current = JSON.parse(readFileSync(path, 'utf-8'));
  if (JSON.stringify(current) === JSON.stringify(next)) return false;
  writeFileSync(path, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`Updated ${path}:`, JSON.stringify(next));
  return true;
}

async function main() {
  const apiKey = process.env.GOOGLE_PLACES_SERVER_API_KEY;
  const placeId = process.env.PUBLIC_GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) {
    throw new Error('GOOGLE_PLACES_SERVER_API_KEY or PUBLIC_GOOGLE_PLACE_ID is not set');
  }

  const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'regularOpeningHours,rating,userRatingCount',
    },
  });
  if (!res.ok) {
    const body = (await res.text()).replace(/\s+/g, ' ');
    throw new Error(`Places API request failed: ${res.status} ${body}`);
  }

  const data = await res.json();
  const hours = parseHours(data);
  const rating = parseRating(data);

  // Each file updates independently; a missing half keeps its last known value
  // and the workflow's final step turns the run red.
  const hoursChanged = hours !== null && updateJson(HOURS_PATH, hours);
  const ratingChanged = rating !== null && updateJson(RATING_PATH, rating);
  if (!hoursChanged && !ratingChanged) console.log('Nothing to update.');

  if (!hours) console.log('::error::The listing returned no usable opening hours');
  if (!rating) console.log('::error::The listing returned no usable rating');
  setOutput('changed', String(hoursChanged || ratingChanged));
  setOutput('incomplete', String(!hours || !rating));
}

main().catch((err) => {
  // "::error::" makes the reason visible as an annotation on the run page.
  console.log(`::error::${err.message}`);
  process.exit(1);
});
