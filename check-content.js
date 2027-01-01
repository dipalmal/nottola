/* check-content.js — valida i file di contenuto e le mappe dei filosofi. */
const fs = require("fs");
const vm = require("vm");

const ctx = { window: {} };
vm.createContext(ctx);

function load(p) { vm.runInContext(fs.readFileSync(p, "utf8"), ctx); }

load("js/content.it.js");
for (const b of ["5-7", "8-10", "media", "famiglia"]) load(`js/content.it.${b === "5-7" ? "5-7" : b === "8-10" ? "8-10" : b === "media" ? "media" : "famiglia"}.js`);
load("js/content.it.miti.js");

// English locale
load("js/content.en.js");
for (const b of ["5-7", "8-10", "media", "famiglia"]) {
  const f = b === "5-7" ? "5-7" : b === "8-10" ? "8-10" : b;
  load(`js/content.en.${f}.js`);
}
load("js/content.en.miti.js");

const C = ctx.window.GUFO_I18N.it;
const E = ctx.window.GUFO_I18N.en;

// parse PHILOSOPHERS maps via regex
function parseMap(file, varName = "PHILOSOPHERS") {
  const src = fs.readFileSync(file, "utf8");
  const m = src.match(new RegExp("var " + varName + " = \\{([\\s\\S]*?)\\};"));
  if (!m) throw new Error("no map " + varName + " in " + file);
  const obj = {};
  const re = /"([^"]+)"\s*:\s*"([^"]+)"/g;
  let mm;
  while ((mm = re.exec(m[1]))) obj[mm[1]] = mm[2];
  return obj;
}
const maps = {
  app: parseMap("js/app.js"),
  scheda: parseMap("js/scheda.js"),
  miti: parseMap("js/miti.js"),
};
const enMaps = {
  app: parseMap("js/app.js", "PHILOSOPHERS_EN"),
  scheda: parseMap("js/scheda.js", "PHILOSOPHERS_EN"),
  miti: parseMap("js/miti.js", "PHILOSOPHERS_EN"),
};

const errors = [];
function err(msg) { errors.push(msg); }

// required fields for band cards
const cardFields = ["id", "icon", "theme", "title", "situation", "question"];
const optionFields = ["text", "feedback"];

function checkCard(c, band) {
  for (const f of cardFields) if (c[f] === undefined) err(`${band}/${c.id || "?"}: missing field ${f}`);
  if (!c.why || typeof c.why !== "object") err(`${band}/${c.id}: missing why`);
  else {
    if (typeof c.why.q !== "string") err(`${band}/${c.id}: missing why.q`);
    if (typeof c.why.a !== "string") err(`${band}/${c.id}: missing why.a`);
    if (typeof c.why.a === "string" && /\bpensi\?\s*$/.test(c.why.a.trim())) err(`${band}/${c.id}: trailing generic question in why.a`);
  }
  if (!Array.isArray(c.options) || c.options.length < 2) err(`${band}/${c.id}: options missing/short`);
  else c.options.forEach((o, i) => {
    for (const f of optionFields) if (typeof o[f] !== "string") err(`${band}/${c.id}: option ${i} missing ${f}`);
  });
}

function checkMiti(c) {
  for (const f of ["id", "icon", "theme", "title", "story", "idea", "question"]) if (c[f] === undefined) err(`miti/${c.id || "?"}: missing field ${f}`);
  if (!c.why || typeof c.why !== "object") err(`miti/${c.id}: missing why`);
  else {
    if (typeof c.why.q !== "string") err(`miti/${c.id}: missing why.q`);
    if (typeof c.why.a !== "string") err(`miti/${c.id}: missing why.a`);
    if (typeof c.why.a === "string" && /\bpensi\?\s*$/.test(c.why.a.trim())) err(`miti/${c.id}: trailing generic question in why.a`);
  }
}

for (const band of ["5-7", "8-10", "media", "famiglia"]) {
  const cards = (C.bands && C.bands[band] && C.bands[band].cards) || [];
  if (cards.length === 0) err(`band ${band}: no cards`);
  const ids = new Set();
  cards.forEach(c => {
    if (ids.has(c.id)) err(`${band}: duplicate id ${c.id}`);
    ids.add(c.id);
    checkCard(c, band);
  });
}
const mitiCards = (C.miti && C.miti.cards) || [];
if (mitiCards.length === 0) err("miti: no cards");
const mitiIds = new Set();
mitiCards.forEach(c => {
  if (mitiIds.has(c.id)) err(`miti: duplicate id ${c.id}`);
  mitiIds.add(c.id);
  checkMiti(c);
});

// philosopher map consistency
// app.js is superset
for (const name of Object.keys(maps.scheda)) if (!(name in maps.app)) err(`scheda has ${name} not in app`);
for (const name of Object.keys(maps.miti)) if (!(name in maps.app)) err(`miti has ${name} not in app`);

// English philosopher map consistency
for (const name of Object.keys(enMaps.scheda)) if (!(name in enMaps.app)) err(`en: scheda has ${name} not in app`);
for (const name of Object.keys(enMaps.miti)) if (!(name in enMaps.app)) err(`en: miti has ${name} not in app`);

// collect all content text
function collectStrings(obj, out = []) {
  if (typeof obj === "string") out.push(obj);
  else if (Array.isArray(obj)) obj.forEach(x => collectStrings(x, out));
  else if (obj && typeof obj === "object") Object.values(obj).forEach(x => collectStrings(x, out));
  return out;
}
const texts = collectStrings(C);

// for each map key present in content, ensure it's in all three maps
const allNames = new Set([...Object.keys(maps.app), ...Object.keys(maps.scheda), ...Object.keys(maps.miti)]);
for (const name of allNames) {
  const inContent = texts.some(t => t.includes(name));
  if (inContent) {
    if (!(name in maps.app)) err(`philosopher ${name} in content but missing in app`);
    if (!(name in maps.scheda)) err(`philosopher ${name} in content but missing in scheda`);
    if (!(name in maps.miti)) err(`philosopher ${name} in content but missing in miti`);
  }
}

// English content philosopher names must be in all three English maps
const enTexts = collectStrings(E);
const enAllNames = new Set([...Object.keys(enMaps.app), ...Object.keys(enMaps.scheda), ...Object.keys(enMaps.miti)]);
for (const name of enAllNames) {
  const inContent = enTexts.some(t => t.includes(name));
  if (inContent) {
    if (!(name in enMaps.app)) err(`en: philosopher ${name} in content but missing in app`);
    if (!(name in enMaps.scheda)) err(`en: philosopher ${name} in content but missing in scheda`);
    if (!(name in enMaps.miti)) err(`en: philosopher ${name} in content but missing in miti`);
  }
}

// ---------- English locale validation ----------
const enCardFields = cardFields;
const enBandMetaFields = ["label", "name", "desc", "reflection", "whyOpen", "quote"];
for (const band of ["5-7", "8-10", "media", "famiglia"]) {
  const cards = (E.bands && E.bands[band] && E.bands[band].cards) || [];
  if (cards.length === 0) err(`en: band ${band}: no cards`);
  const ids = new Set();
  cards.forEach(c => {
    if (ids.has(c.id)) err(`en: ${band}: duplicate id ${c.id}`);
    ids.add(c.id);
    checkCard(c, "en:" + band);
  });
  // band metadata present
  const meta = E.bands && E.bands[band];
  if (meta) for (const f of enBandMetaFields) if (meta[f] === undefined) err(`en: band ${band}: missing meta ${f}`);
}
const enMitiCards = (E.miti && E.miti.cards) || [];
if (enMitiCards.length === 0) err("en: miti: no cards");
const enMitiIds = new Set();
enMitiCards.forEach(c => {
  if (enMitiIds.has(c.id)) err(`en: miti: duplicate id ${c.id}`);
  enMitiIds.add(c.id);
  checkMiti(c);
  // English trailing generic question check
  if (c.why && typeof c.why.a === "string" && /\bdo you think\?\s*$/i.test(c.why.a.trim())) err(`en: miti/${c.id}: trailing generic question in why.a`);
});
// English why.a trailing generic check for bands
for (const band of ["5-7", "8-10", "media", "famiglia"]) {
  const cards = (E.bands && E.bands[band] && E.bands[band].cards) || [];
  cards.forEach(c => {
    if (c.why && typeof c.why.a === "string" && /\bdo you think\?\s*$/i.test(c.why.a.trim())) err(`en: ${band}/${c.id}: trailing generic question in why.a`);
  });
}

// UI key parity between Italian and English
const itUiKeys = Object.keys((C.ui) || {});
const enUiKeys = Object.keys((E.ui) || {});
for (const k of itUiKeys) if (enUiKeys.indexOf(k) === -1) err(`en: ui missing key ${k}`);
for (const k of enUiKeys) if (itUiKeys.indexOf(k) === -1) err(`en: ui extra key ${k}`);

// English miti trailing generic question in why.a (already checked above) and required miti fields

// check for philosopher names in content not in any map (heuristic: capitalized words followed by known verbs)
// (best-effort) already covered by map keys; report unknown capitalized candidates? skip.

if (errors.length) {
  console.error("CONTENT CHECK FAILED — " + errors.length + " issue(s):");
  errors.forEach(e => console.error("  - " + e));
  process.exit(1);
} else {
  console.log("CONTENT CHECK PASSED");
}
