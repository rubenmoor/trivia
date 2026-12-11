#!/usr/bin/env node
// Flags on-screen literals outside the catalog (plans/15a-ui-translation.md, LUI-1), and checks
// the shipping catalogs against `es`: shortcut keys, `{param}` sets, untranslated leaves (LUI-5).
// Usage: node scripts/check-literals.mjs [path…]  (default src/game src/lib src/App.svelte; relative to app/client)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SPANISH = /[áéíóúñÁÉÍÓÚÑ¡¿]/;
const LETTER = /\p{L}/u;
const ATTRS = /\b(aria-label|title|placeholder|alt)\s*=\s*("[^"]*"|'[^']*')/g;

/** Not player text: the `/?efectos` dev aid (UI-10); language endonyms (data, plan 68). */
const SKIP = ["src/game/EffectsDemo.svelte", "src/lib/i18n.ts"].map((p) => resolve(root, p));

/** Same length, newlines kept, so offsets and line numbers stay. */
const blank = (s) => s.replace(/[^\n]/g, " ");

function files(path) {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path)
    .sort()
    .flatMap((f) => files(join(path, f)))
    .filter((f) => /\.(svelte|ts|js|mjs)$/.test(f) && !/\.test\.ts$/.test(f) && !SKIP.includes(f));
}

/** Blanks `//` and `/* *\/` comments in JS/TS; strings and template literals stay. */
function stripJs(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") {
      const end = src.indexOf("\n", i);
      const j = end < 0 ? src.length : end;
      out += blank(src.slice(i, j));
      i = j;
    } else if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      const j = end < 0 ? src.length : end + 2;
      out += blank(src.slice(i, j));
      i = j;
    } else if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < src.length && src[j] !== c && !(c !== "`" && src[j] === "\n")) j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

/** Blanks balanced `{…}` expressions (string-aware); returns the markup without them. */
function stripExpressions(src) {
  let out = "";
  let depth = 0;
  let quote = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (depth === 0) {
      if (c === "{") depth = 1, (out += " ");
      else out += c;
      continue;
    }
    if (quote) {
      if (c === "\\") (out += blank(src.slice(i, i + 2))), i++;
      else {
        if (c === quote) quote = null;
        out += blank(c);
      }
      continue;
    }
    if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "{") depth++;
    else if (c === "}") depth--;
    out += blank(c);
  }
  return out;
}

function lineAt(src, offset) {
  return src.slice(0, offset).split("\n").length;
}

function check(path) {
  const raw = readFileSync(path, "utf8");
  const hits = [];
  let code;
  if (path.endsWith(".svelte")) {
    // <style> is not text; <script> is JS; the rest is markup.
    const SCRIPT = /(<script[^>]*>)([\s\S]*?)(<\/script>)/g;
    const base = raw.replace(/<style[\s\S]*?<\/style>/g, blank);
    code = base
      .replace(SCRIPT, (_, a, body, b) => blank(a) + stripJs(body) + blank(b))
      .replace(/<!--[\s\S]*?-->/g, blank);
    const markup = stripExpressions(base.replace(SCRIPT, blank).replace(/<!--[\s\S]*?-->/g, blank));
    for (const m of markup.matchAll(/<[a-zA-Z/!][^>]*>/g)) {
      for (const a of m[0].matchAll(ATTRS))
        if (LETTER.test(a[2])) hits.push([m.index + a.index, `${a[1]}=${a[2].replace(/\s+/g, " ")}`]);
    }
    // <kbd> holds key names (Enter, Esc), not text (LUI-4).
    const text = markup.replace(/<kbd>[^<]*<\/kbd>/g, blank).replace(/<[a-zA-Z/!][^>]*>/g, blank);
    for (const m of text.matchAll(/[^\s]+(?:[ \t]+[^\s]+)*/g))
      if (LETTER.test(m[0])) hits.push([m.index, `text "${m[0].replace(/\s+/g, " ")}"`]);
  } else code = stripJs(raw);
  for (const m of code.matchAll(new RegExp("[^\\n]*" + SPANISH.source + "[^\\n]*", "g")))
    hits.push([m.index, `Spanish "${m[0].trim().slice(0, 80)}"`]);
  return hits.map(([offset, what]) => ({ line: lineAt(raw, offset), what }));
}

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const paths = (args.length ? args : ["src/game", "src/lib", "src/App.svelte"]).map((p) => resolve(root, p));
let failed = 0;
for (const file of paths.flatMap(files)) {
  const seen = new Set();
  for (const { line, what } of check(file).sort((a, b) => a.line - b.line)) {
    if (seen.has(line + what)) continue;
    seen.add(line + what);
    console.log(`${relative(process.cwd(), file)}:${line}: ${what}`);
    failed++;
  }
}
if (failed) console.error(`${failed} literal(s) outside the catalog (src/locales/es.ts).`);

const es = (await import("../src/locales/es.ts")).default;
const CATALOGS = {
  es,
  "es-ES": (await import("../src/locales/es-ES.ts")).esES,
  en: (await import("../src/locales/en.ts")).en,
  de: (await import("../src/locales/de.ts")).de,
  "zh-Hans": (await import("../src/locales/zh-Hans.ts")).zhHans,
  "zh-Hant": (await import("../src/locales/zh-Hant.ts")).zhHant,
};
/** Shortcut keys live together; `flag.key` works on every screen. `join` binds no catalog key. A dialog's keys join the
 * screen it opens over (the flag dialog over Question, Mods and the badge page over Start / Player). */
const SCREENS = {
  question: ["joker.hint.key", "joker.skip.key", "joker.easier.key", "joker.category.key", "joker.snipe.key", "screen.question.replayKey", "screen.question.peekKey", "flag.unflagKey"],
  start: ["screen.start.newKey", "screen.start.languageKey", "mods.openKey", "mods.refreshKey", "mods.allOffKey"],
  player: ["screen.player.badgesKey", "career.page.toggleKey"],
  flags: ["flag.copyAllKey", "flag.sendAllKey"],
  mode: ["mode.gamemasterKey", "mode.soloKey", "mode.multiKey", "mode.rrCoopKey", "mode.rrCompetitiveKey", "mode.timedKey"],
  choice: ["customize.openKey"],
};
/** Screens that show answers `A`–`D`. */
const ANSWERS = ["question", "timed"];
SCREENS.timed = SCREENS.question; // Timed binds the Question screen's keys (decision 290)
/** Permanent: leaves that may read the same as in `es` / `en`, one reason each (the comment). */
const SAME_OK = [
  /^app\.title$/, // game name
  /^overlay\.mods$/, // «Mods» in every language
  /^mods\.(open|title)$/, // «Mods»
  /^consent\.no$/, // «No»
  /^screen\.start\.(name|close)$/, // proper name field, «Cerrar» shared
  /^credits\.(audio|video)$/, // «Audio», «Video»
  /^(standings|seat)\.team$/, // de «Team», loanword
  /^overlay\.soundtrack$/, // de «Soundtrack», loanword
  /^credits\.version$/, // de «Version {version}», same word
  /^mods\.kind\.code$/, // de «Code», loanword
  /^configure\.presets\.standard$/, // de «Standard», loanword
  /^screen\.player\.placeholder$/, // de «Name», same word
  /^picker\.letters$/, // zh: Latin letters for the name picker, as en
  /\.key$/, // shortcut letters
  /Key$/, // shortcut letters
];
/** Temporary: untranslated leaves, each owned by an open task (`pm show`; closed = fails). PLACEHOLDER(<task id>). */
const TEMPORARY = [
  // PLACEHOLDER(2464): rules text English in every catalog until approved and translated
  { re: /^rules\./, task: 2464, subject: "Rules screens: translate the approved rules text into every UI language" },
];

const isLeaf = (v) => typeof v === "string" || Array.isArray(v) || "other" in v;
const texts = (v) => (typeof v === "string" ? [v] : Object.values(v));
const params = (v) => [...new Set(texts(v).flatMap((s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1])))].sort().join(",");

function leaves(node, path = "", out = new Map()) {
  for (const [k, v] of Object.entries(node)) {
    const p = path ? `${path}.${k}` : k;
    if (isLeaf(v)) out.set(p, v);
    else leaves(v, p, out);
  }
  return out;
}

const base = leaves(es);
const enLeaves = leaves(CATALOGS.en);
for (const t of TEMPORARY) t.used = {};
const problems = [];
for (const [lang, catalog] of Object.entries(CATALOGS)) {
  const own = leaves(catalog);
  const full = lang === "es-ES" ? new Map([...base, ...own]) : own;
  for (const [p, v] of own) {
    const b = base.get(p);
    if (texts(v).some((t) => typeof t !== "string" || (!t.trim() && !/[oO]pen$/.test(p)))) problems.push(`${lang}: ${p} is empty (only an opening-mark prefix \`…Open\` may be)`);
    else if (b === undefined) problems.push(`${lang}: ${p} is not in es`);
    else if (params(v) !== params(b)) problems.push(`${lang}: ${p} has {${params(v)}}, es {${params(b)}}`);
    else {
      const same = [];
      const pv = JSON.stringify(v);
      if ((lang === "en" || lang === "de" || lang.startsWith("zh")) && pv === JSON.stringify(b)) same.push("es");
      const e = enLeaves.get(p);
      if (lang !== "en" && e !== undefined && pv === JSON.stringify(e)) same.push("en");
      if (same.length && /\p{L}/u.test(texts(v).join("").replace(/\{\w+\}/g, "")) && !SAME_OK.some((r) => r.test(p))) {
        const t = TEMPORARY.find((x) => x.re.test(p));
        if (t) (t.used[lang] ??= []).push(p);
        else problems.push(`${lang}: ${p} is the same as in ${same.join(" and ")}`);
      }
    }
  }
  for (const [screen, keys] of Object.entries(SCREENS)) {
    const live = [...keys, "flag.key"].map((p) => [p, full.get(p)]);
    const seen = new Map();
    for (const [p, k] of live) {
      if (typeof k !== "string" || !/^\p{L}$/u.test(k)) problems.push(`${lang}: ${p} «${k}» is not a single letter`);
      else if (ANSWERS.includes(screen) && /^[a-d]$/i.test(k)) problems.push(`${lang}: ${p} «${k}» is an answer key`);
      else if (seen.has(k.toLowerCase())) problems.push(`${lang}: ${p} «${k}» = ${seen.get(k.toLowerCase())} (${screen})`);
      else seen.set(k.toLowerCase(), p);
    }
  }
}
// Every catalog language has a base bundle with a pool, in the full build and the demo (decision 865).
const DATA = resolve(root, "../data");
const bundles = JSON.parse(readFileSync(join(DATA, "bundles.json"), "utf8")).bundles.filter((b) => b.kind === "base" && b.source !== "mod");
for (const lang of Object.keys(CATALOGS)) {
  for (const dir of ["", "demo/"]) {
    const files = bundles.filter((b) => b.languages.includes(lang)).map((b) => `${dir}${b.id === "base" ? "" : `bundles/${b.id}/`}${lang === "es" ? "pool.json" : `pool.${lang}.json`}`);
    const has = files.some((f) => { try { return JSON.parse(readFileSync(join(DATA, f), "utf8")).questions.length > 0; } catch { return false; } });
    if (!has) problems.push(`${lang}: no base bundle with questions in app/data/${dir} (looked for ${files.join(", ") || "no base bundle lists it"})`);
  }
}
// Temporary exceptions: owned by an open task, and still needed.
const list = process.argv.includes("--temporary");
for (const t of TEMPORARY) {
  const n = Object.entries(t.used).map(([l, a]) => `${l} ${a.length}`).join(", ");
  if (!n) problems.push(`temporary exception ${t.re} (task ${t.task}) matches no untranslated leaf: remove it`);
  if (list) console.log(`task ${t.task}: ${t.subject}: ${t.re} (${n || "none"})`);
  const r = spawnSync("pm", ["show", String(t.task)], { encoding: "utf8" });
  if (r.status === 0) {
    const st = /^# Task \d+:.*?\((\w+)/m.exec(r.stdout)?.[1];
    if (st !== "open") problems.push(`temporary exception ${t.re}: task ${t.task} is ${st ?? "unknown"}, not open: translate the leaves or name an open task`);
  }
}
if (list) process.exit(TEMPORARY.length ? 1 : 0);
for (const p of problems) console.log(`src/locales: ${p}`);
if (problems.length) console.error(`${problems.length} catalog problem(s).`);
if (failed || problems.length) process.exit(1);
