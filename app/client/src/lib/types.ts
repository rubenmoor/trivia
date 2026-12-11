// Shared types: the playable pool, app/data/pool.json (plans/02-question-pool.md, D-35), the engine's views
// and credits.json. The authoring side (authoring/ui/src/lib/types.ts) extends the pool types with review fields.

export type Status = "draft" | "approved" | "rejected" | "needs_work";

export interface Media {
  type: "image" | "audio" | "video";
  role: "decorative" | "illustrative" | "essential";
  source_url: string | null;
  /** Exact URL of the picked file; served from the media cache (D-17). */
  file_url: string | null;
  credit: string | null;
  /** Audio/video only: play just this window, seconds (decision 644); absent = the whole file. */
  excerpt?: Excerpt;
}

export interface Excerpt {
  start: number;
  end: number;
}

/** Background image for audio questions (D-14). */
export interface Background {
  source_url: string | null;
  /** Exact URL of the picked file; served from the media cache (D-17). */
  file_url: string | null;
  credit: string | null;
}

/** A broad category of one bundle's categories file (D-19, D-43). */
export interface Category {
  slug: string;
  /** Old format and mods only; names come from names files (decision 259). */
  name?: string;
  bundle: string;
  subcategories: string[];
  /** One of subjects.json's ids; mods: optional (decision 588), none if missing or unknown. */
  subject?: string;
}

/** The supply check before a new game (GF-5, engine/selection.ts). */
export interface Supply {
  ok: boolean;
  available: number;
  /** `seat`: rr-competitive's session check, one row per seat × level. */
  levels: { level: number; range: [number, number]; candidates: number; missing: number; seat?: number }[];
}

/** A custom difficulty ramp (D-88): integers 1–15, end ≥ start. */
export interface Difficulty {
  start: number;
  end: number;
}

/** A game's configuration (plan 27, D-38, D-39, D-88): what the configure screen shows. */
export interface Choice {
  /** null with a custom `difficulty`. */
  age_group: string | null;
  difficulty: Difficulty | null;
  /** In bundles.json order, any combination (plan 71, plan 151). */
  bundles: string[];
  /** 1–20. */
  levels: number;
  /** Cards per level, 0–4; 0: the question opens at once. */
  cards: number;
  video: boolean;
  audio: boolean;
  /** «Select answer to advance to next level» (D-105): false = the padlock reveals. */
  answers: boolean;
  /** Timed mode: hectic = the base times, normal = double. */
  pace?: "hectic" | "normal";
  jokers: JokerBudget;
}

/** The save's one language tag, UI and questions (plan 126); a game's questions are in that language (decision 865: no es fallback).
 * A game keeps the question locale it started in. */
export type Language = string;

/** A known player (engine/game.ts `players`, D-28). */
export interface Player {
  name: string;
  games: number;
  won: number;
  last_played: string | null;
}

export type JokerName = "hint" | "skip" | "easier" | "category" | "snipe";

/** 13-game-modes.md "Implementation notes"; plan 36 builds `gamemaster` and `solo`. */
export type BaseMode = "gamemaster" | "solo" | "rr-coop" | "rr-competitive" | "timed";
/** A way of playing with its goal: `<base>-endless` plays endless (decision 870). */
export type GameMode = BaseMode | "solo-endless" | "rr-coop-endless" | "rr-competitive-endless" | "timed-endless";
/** A session seat's device kind, kept in the save for a restart (plan 172): a pad (no index, numbering changes), keyboard
 * and mouse, keyboard-only round-robin, a keyboard-only `timed` claim key. */
export type SeatDevice = "pad" | "kbm" | "shared" | { key: string };

/** A count per joker; null = unlimited (13-game-modes.md, MD-1). */
export type JokerBudget = Record<JokerName, number | null>;

/** An engine error code with its params (D-57); lib/errors.ts renders it. */
export interface ErrorInfo {
  code: string;
  params: Record<string, unknown>;
}

export interface JokerState {
  available: boolean;
  /** Why it can't be played right now; reasonText() renders it. */
  reason: ErrorInfo | null;
}

export interface Jokers {
  hint: JokerState;
  /** Subcategory and category keys: bundle + slug (subKey, decision 259). */
  skip: JokerState & { purge: JokerState & { subcategory: string } };
  easier: JokerState;
  category: JokerState & {
    categories: {
      slug: string; key: string; bundle: string; available: boolean; subcategories: { key: string; available: boolean }[];
    }[];
  };
  snipe: JokerState;
}

/** What a played joker did (`playJoker` → `event`), for the animation. */
export type JokerEvent =
  | { joker: "hint"; hint: number }
  | { joker: "skip"; purged: string | null }
  | { joker: "easier"; from: number; to: number }
  | { joker: "category"; subcategory: string }
  | { joker: "snipe"; outcome: "miss"; index: number }
  | { joker: "snipe"; outcome: "hit"; index: number; correct_index: number };

/** A flagged question as «Preguntas marcadas» shows it (decision 60); `answer` null while it's on screen. */
export interface Flagged {
  question_id: string;
  flagged_on: string;
  player: string | null;
  level?: number;
  note?: string;
  /** The game's question locale (decision 102); missing = es. */
  locale?: string;
  /** Last successful report send (plan 93). */
  reported_on?: string;
  /** As the player saw it, else the current pool's text. */
  question: string | null;
  answer: string | null;
}

/** The game as the engine shows it to the TV (engine/game.ts `view`): no correct answer before the final answer. */
export interface Game {
  id: number;
  /** null only for games from before players existed (D-28). */
  player: string | null;
  result: null | "won" | "lost" | "completed" | "abandoned";
  level: number;
  phase: "select" | "question" | "won" | "lost" | "completed";
  options: { description: string }[];
  history: { level: number; correct: boolean }[];
  can_undo: boolean;
  /** Subcategories (keys, decision 259) purged with «Paso» in this game. */
  purged: string[];
  /** The level repeats after a «Francotirador» hit (until a card is picked). */
  repeat: boolean;
  /** Joker availability while a question is on screen, else null (09-jokers.md). */
  jokers: Jokers | null;
  /** Game settings (13-game-modes.md, MD-1): the joker budget per game, null = unlimited;
   * age group and bundles as stored (plan 27), missing = `DEFAULT_AGE_GROUP` / every bundle;
   * mode as stored, missing = `gamemaster`; `customized` outside gamemaster mode (plan 36);
   * difficulty, levels, cards, video, audio (D-88): missing = age group, 12, 4, allowed; answers (D-105): missing = on. */
  settings: {
    jokers: JokerBudget; age_group?: string; bundles?: string[]; mode?: GameMode; customized?: boolean;
    difficulty?: Difficulty; levels?: number; cards?: number; video?: false; audio?: false; answers?: false;
    /** timed only; missing = hectic. */
    pace?: "normal";
    /** Gamemaster mode's Endless switch (decision 870): no levels to win, difficulty follows the answers. */
    endless?: true;
  };
  /** Endless play only (an endless mode, or gamemaster mode's switch): session points and the current difficulty. */
  endless?: { points: number; difficulty: number; answered: number; right_streak: number };
  /** Uses left in this game per joker, null = unlimited (MD-1). */
  jokers_left: JokerBudget;
  question: {
    id: string;
    question: string;
    answers: string[];
    media: Media;
    background: Background | null;
    /** The hints shown so far through «Soplo» (D-27). */
    hints: string[];
    /** Answer indexes struck out by «Francotirador» misses. */
    struck: number[];
    /** The subcategory (key, decision 259) chosen with «Cambiazo» for this question, or null. */
    swapped_to: string | null;
  } | null;
  /** A reveal (D-105): `chosen` null, `correct` false, `revealed`. */
  last: {
    question_id: string;
    chosen: number | null;
    correct: boolean;
    revealed?: true;
    correct_index: number;
    answer: string;
    fun_fact: string;
    /** In a session: the seat that gave this final answer. */
    seat?: number;
    /** timed: the claimer's 6 s ran out; nobody claimed in the 30 s. */
    timeout?: true;
    unclaimed?: true;
  } | null;
  /** The multiplayer session (milestone 16); absent outside one (the frozen fixtures replay unchanged). `seats` in join order; the top-level fields are the turn seat's game
   * (a finished session: the winner's, else the last answerer's; rr-coop: the team's, so `level` and `jokers_left` repeat on every seat), `last` the session's last final answer. */
  session?: {
    mode: GameMode;
    turn: number;
    seats: {
      player: string | null; status: "playing" | "out" | "won" | "lost"; level: number; age_group: string | null; jokers_left: JokerBudget;
      /** Missing on sessions before plan 172. */
      device?: SeatDevice;
      /** endless only: session points (rr-coop: the team's, the same on every seat) and the rank by them, ties share it (1, 2, 2, 4);
       * timed-endless: the best seat still in ranks first (decision 875). */
      points?: number; rank?: number;
      /** timed only: lives left, a correct answer this round, the round's last question without one yet. */
      lives?: number; correct_this_round?: boolean; last_chance?: boolean;
    }[];
    /** timed only (plan 159): times are epoch ms; null while claimed or paused. */
    timed?: {
      round: number; sudden_death: boolean; repeat: number; round_size: number; question_in_round: number;
      /** The question is on screen (decision 296); until then no deadline. */
      shown: boolean;
      deadline: number | null; claim: { seat: number; deadline: number; /** ms of the question's clock left at the claim */ question_left: number } | null; paused: boolean;
      hints_shown: number | null; all_at_risk: boolean;
      /** The round before this one had no answer at all: every seat in lost a heart. */
      idle_round: boolean;
      /** The clocks in ms (the game's pace). */
      question_ms: number; hint_ms: number; claim_ms: number;
    };
  };
}

/** credits.json, made by app/client/credits.ts at build time (PUB-5, plan 47). */
export type CreditKind = "image" | "audio" | "video" | "background";

export interface MediaCredit {
  kind: CreditKind;
  title: string;
  /** null: unknown author (the screen shows its own text). */
  author: string | null;
  author_url: string | null;
  license: string;
  license_url: string | null;
  source_url: string;
  provider: string | null;
  /** Packaged file: shippedName(file_url) (resolve.mjs, credits_check.mjs). */
  file_url: string;
}

/** A row of a public/<dir>/CREDITS.md table (sounds, horizon images). */
export interface AssetCredit {
  file: string;
  used_for: string;
  source: string;
  source_url: string | null;
  author: string;
  license: string;
}

export interface Credits {
  version: 1;
  /** Licence files at the repo root (plan 40), with their first line. */
  game: { file: string; title: string }[];
  media: MediaCredit[];
  sounds: { entries: AssetCredit[] };
  horizon: { entries: AssetCredit[] };
  fonts: { name: string; file: string; license: string; license_file: string }[];
  /** Controller glyphs drawn for the game (Glyph.svelte). */
  glyphs: boolean;
  /** Steam achievement icons drawn for the game (`app/desktop/achievements/`). */
  achievements: boolean;
  libraries: { name: string; version: string; license: string; url: string }[];
}
