// The save document on disk (plan 49, PORT-4): parse/upgrade and flags.
import { pyLen } from "./pycompat.ts";
import { SAVE_VERSION, SPANISH, isSeatDevice, type FlagEntry, type FlagText, type GameState, type Language, type SaveData } from "./state.ts";

const isObject = (v: unknown): v is Record<string, any> => typeof v === "object" && v !== null && !Array.isArray(v);

// Version n → n + 1, keyed by n.
const UPGRADES: Record<number, (doc: Record<string, any>) => Record<string, any>> = {
  1: (doc) => ({ ...doc, reports: [] }), // plan 36: «Reportar pregunta»
  2: upgradeBurns, // plan 65: seen counters
  3: mergeReports, // decision 60: one entry per flag
  4: (doc) => doc, // plan 157: session rows (seats); no v4 save has any, the bump keeps older builds off a session
  5: (doc) => doc, // plan 195: careers; the bump keeps older builds off a save with one
  6: endlessModes, // decision 870: endless is a mode, the flag gamemaster mode's only
};

/** v6 → v7: mode `endless` → `solo-endless`; solo, rr-coop, rr-competitive with `settings.endless` → their endless mode
 * without the flag (every state of a row, undo snapshots too); `rules_seen`'s `endless` → `solo-endless`. */
function endlessModes(doc: Record<string, any>): Record<string, any> {
  const state = (s: unknown): unknown => {
    if (!isObject(s) || !isObject(s.settings)) return s;
    const { endless, ...settings } = s.settings;
    const mode = settings.mode;
    const to = mode === "endless" ? "solo-endless" : endless && ["solo", "rr-coop", "rr-competitive"].includes(mode) ? `${mode}-endless` : null;
    return { ...s, settings: to ? { ...settings, mode: to } : s.settings, ...(s.undo ? { undo: state(s.undo) } : {}) };
  };
  const games = Array.isArray(doc.games) ? doc.games.map((g: unknown) => (!isObject(g) ? g : {
    ...g, state: state(g.state),
    ...(Array.isArray(g.seats) ? { seats: g.seats.map((x: unknown) => (isObject(x) && x.state ? { ...x, state: state(x.state) } : x)) } : {}),
  })) : doc.games;
  const seen = Array.isArray(doc.rules_seen) ? { rules_seen: doc.rules_seen.map((m: unknown) => (m === "endless" ? "solo-endless" : m)) } : {};
  return { ...doc, games, ...seen };
}

/** v2 → v3: a player's burn → one seen row; a burn for everyone (player_id null) → blocked. */
function upgradeBurns({ burned, ...doc }: Record<string, any>): Record<string, any> {
  if (!Array.isArray(burned) || !burned.every(isObject)) throw new Error("burned must hold objects");
  const seen = burned.filter((b) => b.player_id !== null)
    .map((b) => ({ question_id: b.question_id, game_id: b.game_id, seen_on: b.burned_on }));
  const blocked = [...new Set(burned.filter((b) => b.player_id === null).map((b) => b.question_id))];
  return { ...doc, seen, blocked, notified_exhausted: [] };
}

/** v3 → v4: each report becomes a flag, or adds its note to the question's flag. */
function mergeReports({ reports, ...doc }: Record<string, any>): Record<string, any> {
  if (!Array.isArray(reports) || !reports.every(isObject)) throw new Error("reports must hold objects");
  const names = new Map(Array.isArray(doc.players) ? doc.players.map((p: Record<string, any>) => [p?.id, p?.name]) : []);
  const flags: Record<string, FlagEntry> = isObject(doc.flags) ? { ...doc.flags } : {};
  for (const r of reports) {
    const old = flags[r.question_id];
    const note = [old?.note, r.note].filter(Boolean).join(" · ");
    flags[r.question_id] = {
      ...(old ?? { flagged_on: r.reported_on, player: names.get(r.player_id) ?? null, level: r.level }),
      ...(note ? { note } : {}),
    };
  }
  return { ...doc, flags };
}

/** A session row's `seats` and `turn` (plan 157). */
function checkSession(g: Record<string, any>): void {
  if (g.seats !== undefined) {
    if (!Array.isArray(g.seats) || !g.seats.length || !g.seats.every(isObject)) throw new Error("seats must be a non-empty list of objects");
    if (!g.seats.every((s: Record<string, any>) => s.player_id === null || typeof s.player_id === "number"))
      throw new Error("a seat's player_id must be a number or null");
    if (!g.seats.every((s: Record<string, any>) => s.state === undefined || isObject(s.state))) throw new Error("a seat's state must be an object");
    if (!g.seats.every((s: Record<string, any>) => s.device === undefined || isSeatDevice(s.device))) throw new Error("a seat's device is unknown");
  }
  if (g.turn !== undefined && !(Number.isInteger(g.turn) && g.turn >= 0 && g.turn < (g.seats?.length ?? 0)))
    throw new Error("turn must be an index into seats");
}

const isCount = (v: unknown) => Number.isInteger(v) && (v as number) >= 0;

/** A player's `career` (plan 195). */
function checkPlayerCareer(c: unknown): void {
  const bad = (what: string) => { throw new Error(`a player's career: ${what}`); };
  if (!isObject(c)) return bad("must be an object");
  if (c.off !== undefined && c.off !== true) bad("off must be true");
  if (!Number.isInteger(c.score)) bad("score must be an integer");
  if (!isObject(c.right) || !Object.values(c.right).every((r) => Array.isArray(r) && r.length === 4 && r.every(isCount))) bad("right must map subjects to 4 counts");
  if (!isObject(c.years) || !Object.values(c.years).every(isCount)) bad("years must map age groups to counts");
  if (!Array.isArray(c.ranks) || c.ranks.length > 10 || !c.ranks.every(isCount)) bad("ranks must be at most 10 numbers");
  if (!isObject(c.badges) || !Object.values(c.badges).every((b) => isObject(b) && typeof b.on === "string" && (b.shown === undefined || b.shown === true)))
    bad("badges must map names to { on, shown? }");
}

/** A game row's `career` (plan 195). */
function checkGameCareer(c: unknown): void {
  if (!isObject(c) || !Array.isArray(c.cursor) || !c.cursor.every(isCount) || (c.ended !== undefined && c.ended !== true))
    throw new Error("a game's career must be { cursor: counts, ended? }");
}

/** A save from a newer game (plan 55): the desktop backs it up as `newer`, not `corrupt`. */
export class SaveNewerError extends Error {
  readonly code = "save_newer";
  constructor() {
    super("save from a newer game");
  }
}

/** A stored document as SaveData; throws on a broken shape or a save from a newer game. */
export function parseSave(json: unknown): SaveData {
  let doc = typeof json === "string" ? JSON.parse(json) : json;
  if (!isObject(doc)) throw new Error("save must be a JSON object");
  if (!Number.isInteger(doc.version) || doc.version < 1) throw new Error("save has no valid version");
  if (doc.version > SAVE_VERSION) throw new SaveNewerError();
  while (doc.version < SAVE_VERSION) doc = { ...UPGRADES[doc.version](doc), version: doc.version + 1 };
  for (const key of ["players", "games", "seen"] as const) {
    if (!Array.isArray(doc[key])) throw new Error(`${key} must be a list`);
    if (!doc[key].every(isObject)) throw new Error(`${key} must hold objects`);
  }
  for (const key of ["blocked", "notified_exhausted"] as const) {
    if (!Array.isArray(doc[key]) || !doc[key].every((v: unknown) => typeof v === "string"))
      throw new Error(`${key} must be a list of IDs`);
  }
  if (!doc.games.every((g: Record<string, any>) => isObject(g.state))) throw new Error("every game needs a state");
  if (!doc.games.every((g: Record<string, any>) => g.locale === undefined || typeof g.locale === "string"))
    throw new Error("a game's locale must be text");
  if (!doc.games.every((g: Record<string, any>) => g.demo === undefined || g.demo === true)) throw new Error("a game's demo mark must be true");
  for (const g of doc.games) {
    checkSession(g);
    if (g.career !== undefined) checkGameCareer(g.career);
  }
  for (const p of doc.players) if (p.career !== undefined) checkPlayerCareer(p.career);
  const flags = doc.flags ?? {};
  if (!isObject(flags)) throw new Error("flags must be an object");
  const stored = doc.language ?? SPANISH;
  const language = isObject(stored) ? stored.ui : stored; // before plan 126: {ui, questions}
  if (typeof language !== "string" || !language) throw new Error("language must be a tag");
  return { ...doc, flags, language } as SaveData;
}

/** app/data/old-keys.json (decision 259): old catKey / subKey → its slug key. */
export interface OldKeys {
  categories: Record<string, string>;
  subcategories: Record<string, string>;
}

/** The save with old subcategory keys mapped (purged, swapped_to, undo states, notified_exhausted); the same save
 * if none. Idempotent: no new key is an old one. */
export function mapOldKeys(save: SaveData, old: OldKeys | null): SaveData {
  const subs = old?.subcategories ?? {};
  const to = (k: string): string => (Object.hasOwn(subs, k) ? subs[k] : k);
  let changed = false;
  const list = (xs: string[]): string[] => {
    const out = xs.map(to);
    if (out.some((x, i) => x !== xs[i])) changed = true;
    return out;
  };
  const state = (s: GameState): GameState => {
    const purged = list(s.purged ?? []);
    const swapped = s.swapped_to ? to(s.swapped_to) : s.swapped_to;
    if (swapped !== s.swapped_to) changed = true;
    return { ...s, ...(s.purged ? { purged } : {}), swapped_to: swapped, undo: s.undo && state(s.undo) };
  };
  const out = {
    ...save, notified_exhausted: list(save.notified_exhausted),
    games: save.games.map((g) => ({
      ...g, state: state(g.state), ...(g.seats ? { seats: g.seats.map((x) => (x.state ? { ...x, state: state(x.state) } : x)) } : {}),
    })),
  };
  return changed ? out : save;
}

/** A fresh save's language (plans 68, 126): of `options`, the exact tag, then its language part, else en, else es. */
export function defaultLanguage(tag: string, options: readonly string[]): Language {
  const exact = options.find((o) => o.toLowerCase() === tag.toLowerCase());
  const base = tag.split("-")[0].toLowerCase();
  return exact ?? options.find((o) => o.toLowerCase() === base) ?? (options.includes("en") ? "en" : "es");
}

/** What the flag dialog sends; `null` unflags. `locale`/`shown`: the game's question (decision 102). */
export type FlagInput = { player: string | null; level?: number; note?: string; locale?: string; shown?: FlagText } | null;

/** Longest flag note, in code points. */
export const MAX_NOTE = 500;

/** Flag, re-note or unflag one question: a new save; a reflag keeps the first `flagged_on`, player, level, locale and text. */
export function setFlag(save: SaveData, qid: string, flag: FlagInput, now: string): SaveData {
  if (typeof qid !== "string" || !qid) throw new Error("id must be a question ID");
  const note = flag?.note?.trim() ?? "";
  if (pyLen(note) > MAX_NOTE) throw new Error(`the note is longer than ${MAX_NOTE} letters`);
  const flags = { ...save.flags };
  if (flag) {
    const first: FlagEntry = {
      flagged_on: now,
      player: flag.player,
      ...(flag.level ? { level: flag.level } : {}),
      ...(flag.locale ? { locale: flag.locale } : {}),
      ...(flag.shown ? { shown: flag.shown } : {}),
    };
    const entry: FlagEntry = { ...(flags[qid] ?? first) };
    if (note) entry.note = note;
    else delete entry.note;
    flags[qid] = entry;
  } else delete flags[qid];
  return { ...save, flags };
}

/** A report of a flagged question went out (plan 93): `reported_on` on its entry, nothing else. */
export function setReported(save: SaveData, qid: string, now: string): SaveData {
  const entry = save.flags[qid];
  if (!entry) throw new Error("the question isn't flagged");
  return { ...save, flags: { ...save.flags, [qid]: { ...entry, reported_on: now } } };
}
