// Steam achievements (plan 86, SW-11, decision 73): derived from the save, never stored.
import type { GameMode, JokerName } from "../lib/types.ts";
import { BADGE_NAMES, careerUnlocks } from "./career.ts";
import { DEFAULT_AGE_GROUP } from "./choice.ts";
import { BUILT_MODES, baseMode, gameMode, isEndlessMode, jokersUsed } from "./game.ts";
import { catKey, categoryOf, isModId, isOurs } from "./pool.ts";
import { LEVELS, PER_LEVEL } from "./selection.ts";
import type { EngineData, GameRow, GameState, SaveData } from "./state.ts";
import { gameLocale, rowStates } from "./state.ts";

/** API names in Steamworks; `mode`: entered with that mode (milestone 16). */
export const ACHIEVEMENTS = [
  { id: "FIRST_WIN" }, { id: "WINS_10" }, { id: "WINS_50" }, { id: "WIN_ADULTS" }, { id: "WIN_ALL_AGES" },
  { id: "FIRST_SOPLO" }, { id: "FIRST_PASO" }, { id: "FIRST_BAJALE" }, { id: "FIRST_CAMBIAZO" }, { id: "FIRST_FRANCOTIRADOR" },
  { id: "ALL_HINTS" }, { id: "PURGE" }, { id: "SUPER_PICKY" }, { id: "WIN_NO_JOKERS" }, { id: "ALL_JOKERS_WIN" },
  { id: "SNIPER_TOP" }, { id: "SOPLO_SAVE" },
  { id: "ALL_CATEGORIES" }, { id: "SPECIALIST" }, { id: "QUESTIONS_1000" }, { id: "POLYGLOT" },
  { id: "GAME_NIGHTS" }, { id: "CHRISTMAS" }, { id: "NIGHT_OWL" }, { id: "FIRST_FLAG" },
  { id: "WIN_RR_COOP", mode: "rr-coop" }, { id: "WIN_RR_COMPETITIVE", mode: "rr-competitive" }, { id: "WIN_TIMED", mode: "timed" },
] as const satisfies readonly { id: string; mode?: GameMode }[];

/** One per regional or topic bundle, entered with its DLC (`BUNDLE_COLOMBIA`), or per career badge (`CAREER_SCORE_100`). */
export type AchievementId = (typeof ACHIEVEMENTS)[number]["id"] | `BUNDLE_${string}` | `CAREER_${string}`;

/** Steam's cap for an unvetted app; 5,000 once vetted (plan 196). */
const STEAM_LIVE_CAP = 100;
/** The 28 funny ones plus 6 regional and 5 topic bundle ones, entered or not: career badges come after them. */
const STEAM_BEFORE_CAREER = 39;

/** Regional and topic bundles whose DLC (and achievement) is in Steamworks. */
const DLC_BUNDLES: readonly string[] = [];

const bundleAchievement = (bundle: string): AchievementId => `BUNDLE_${bundle.toUpperCase()}`;

const FIRST_USE: Record<JokerName, AchievementId> = {
  hint: "FIRST_SOPLO", skip: "FIRST_PASO", easier: "FIRST_BAJALE", category: "FIRST_CAMBIAZO", snipe: "FIRST_FRANCOTIRADOR",
};
const JOKER_MODES: readonly GameMode[] = ["solo", "solo-endless", "rr-coop", "rr-coop-endless", "rr-competitive", "rr-competitive-endless"];
const MODE_WIN = new Map<GameMode, AchievementId>(ACHIEVEMENTS.flatMap((a) => ("mode" in a ? [[a.mode, a.id]] : [])));
const MANY = 50;
const SEEN = 1000;
const DAYS = 7;
const LANGUAGES = 2;
/** «After midnight»: finished before 05:00, local clock. */
const NIGHT_END = 5;

/** A career badge is live iff its position (after the 39, in the order of `BADGE_NAMES`) is within the cap. @internal used by tests */
export function careerLive(id: string, cap = STEAM_LIVE_CAP): boolean {
  const i = BADGE_NAMES.indexOf(id);
  return i >= 0 && STEAM_BEFORE_CAREER + i + 1 <= cap;
}

/** What Steam gets: the funny ones and the career badges (players with the career on), live ones only. */
export function steamUnlocks(save: SaveData, data: EngineData): AchievementId[] {
  return [...new Set<AchievementId>([...earned(save, data), ...(careerUnlocks(save) as AchievementId[])])].filter(inSteamworks);
}

/** In Steamworks now: mode wins with their mode built, bundle ones with their DLC. @internal used by tests */
export function inSteamworks(id: AchievementId): boolean {
  const mode = [...MODE_WIN].find(([, a]) => a === id)?.[0];
  if (mode) return BUILT_MODES.includes(mode);
  if (id.startsWith("CAREER_")) return careerLive(id);
  return id.startsWith("BUNDLE_") ? DLC_BUNDLES.some((b) => bundleAchievement(b) === id) : true;
}

/** Standard rules only (decisions 19, 74, 285): not gamemaster, not customized, 12 levels, 4 cards (timed: 0), answers on,
 * no «Ir a pregunta…»; every game of a session. */
export function qualifies(row: GameRow): boolean {
  const mode = gameMode(row.state);
  const cards = baseMode(mode) === "timed" ? 0 : PER_LEVEL;
  return mode !== "gamemaster" && [row.state, ...rowStates(row)].every((state) => {
    const s = state.settings ?? {};
    return !s.customized && !s.difficulty && (s.levels ?? LEVELS) === LEVELS && (s.cards ?? PER_LEVEL) === cards && s.answers !== false
      && !(state.history ?? []).some((h) => h.outcome === "admin_replace");
  });
}

/** A won row's winning game when it answered the last level right (decision 285); last-standing wins, endless: null. */
export function towerWin(row: GameRow): GameState | null {
  if (row.result !== "won" || isEndlessMode(gameMode(row.state))) return null;
  const mode = baseMode(gameMode(row.state));
  if (mode !== "rr-competitive" && mode !== "timed") return row.state;
  const seat = row.seats?.findIndex((s) => s.result === "won") ?? -1;
  const state = mode === "timed"
    ? { ...row.state, history: (row.state.history ?? []).filter((h) => h.seat === seat) }
    : row.seats?.[seat]?.state;
  const last = state?.history?.at(-1);
  return state && last?.level === LEVELS && last.correct === true ? state : null;
}

type Entry = GameState["history"][number];

/** The history plus the question on screen (its jokers so far). */
function entries(state: GameState): Entry[] {
  const history = state.history ?? [];
  return state.phase === "question" && state.current !== null
    ? [...history, { level: state.level, question_id: state.current, jokers: state.jokers ?? [] }]
    : history;
}

/** Every achievement the save has earned; questions outside `data`'s pool are ignored. */
export function earned(save: SaveData, data: EngineData): AchievementId[] {
  const out = new Set<AchievementId>();
  const games = save.games.filter(qualifies);
  const states = games.flatMap(rowStates);
  const won = games.flatMap((row) => {
    const state = towerWin(row);
    return state ? [{ row, state }] : [];
  });
  const cat = categoryOf(data.broad);
  const correct = states.flatMap((s) => (s.history ?? []).filter((h) => h.correct === true))
    .flatMap((h) => data.byId.get(h.question_id) ?? []);
  const count = <T>(items: T[], key: (x: T) => string | null): Map<string, number> => {
    const m = new Map<string, number>();
    for (const x of items) {
      const k = key(x);
      if (k !== null) m.set(k, (m.get(k) ?? 0) + 1);
    }
    return m;
  };

  if (won.length) out.add("FIRST_WIN");
  if (won.length >= 10) out.add("WINS_10");
  if (won.length >= MANY) out.add("WINS_50");
  const ages = new Set(won.map((w) => w.state.settings.age_group ?? DEFAULT_AGE_GROUP));
  if (ages.has("adults")) out.add("WIN_ADULTS");
  if (data.ageGroups.length && data.ageGroups.every((a) => ages.has(a.id))) out.add("WIN_ALL_AGES");

  for (const g of states) {
    const all = entries(g);
    for (const e of all) {
      const jokers = e.jokers ?? [];
      for (const j of jokers) out.add(FIRST_USE[j]);
      const hints = data.byId.get(e.question_id)?.hints.length ?? 0;
      if (hints && jokers.filter((j) => j === "hint").length >= hints) out.add("ALL_HINTS");
      if (e.outcome === "sniped" && e.level === LEVELS) out.add("SNIPER_TOP");
    }
    if ((g.purged ?? []).length) out.add("PURGE");
    const levels = (outcome: Entry["outcome"]) => new Set(all.filter((e) => e.outcome === outcome).map((e) => e.level));
    const easier = levels("easier");
    if ([...levels("skipped")].some((l) => easier.has(l))) out.add("SUPER_PICKY");
  }

  for (const { row, state } of won) {
    const used = Object.values(jokersUsed({ history: state.history ?? [], jokers: state.jokers ?? [] }));
    if (used.every((n) => n === 0) && JOKER_MODES.includes(gameMode(state))) out.add("WIN_NO_JOKERS");
    if (used.every((n) => n > 0)) out.add("ALL_JOKERS_WIN");
    if (state.history?.at(-1)?.jokers?.includes("hint")) out.add("SOPLO_SAVE");
    if (row.finished_on && Number(row.finished_on.slice(11, 13)) < NIGHT_END) out.add("NIGHT_OWL");
  }
  for (const g of games) {
    const modeWin = g.result === "won" ? MODE_WIN.get(gameMode(g.state)) : undefined;
    if (modeWin) out.add(modeWin);
  }

  const offered = new Set(data.pool.filter((q) => q.status === "approved").map(cat));
  const hit = count(correct, cat);
  // one of our base bundles of the locale, all of it (plan 227); a base pack alone counts
  const bases = data.bundles.filter((b) => b.kind === "base" && isOurs(b.id) && b.languages.includes(data.locale)).map((b) => b.id);
  if (bases.some((id) => {
    const slugs = data.categories.filter((c) => c.bundle === id).map(catKey);
    return slugs.some((c) => offered.has(c)) && slugs.every((c) => !offered.has(c) || hit.has(c));
  })) out.add("ALL_CATEGORIES");
  if ([...hit.values()].some((n) => n >= MANY)) out.add("SPECIALIST");
  if (new Set(states.flatMap((s) => (s.history ?? []).map((h) => h.question_id))).size >= SEEN) out.add("QUESTIONS_1000");
  if (new Set(won.map((w) => gameLocale(w.row))).size >= LANGUAGES) out.add("POLYGLOT");

  const days = games.flatMap((g) => [g.started_on, g.finished_on ?? g.started_on].map((d) => d.slice(0, 10)));
  if (new Set(games.map((g) => g.started_on.slice(0, 10))).size >= DAYS) out.add("GAME_NIGHTS");
  if (days.some((d) => d.endsWith("-12-24") || d.endsWith("-12-25"))) out.add("CHRISTMAS");
  if (Object.keys(save.flags).length) out.add("FIRST_FLAG");

  const fromBundle = count(correct, (q) => q.bundle);
  for (const b of data.bundles)
    if ((b.kind === "region" || b.kind === "theme") && !isModId(b.id) && (fromBundle.get(b.id) ?? 0) >= MANY) out.add(bundleAchievement(b.id));
  return [...out];
}
