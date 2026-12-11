#!/usr/bin/env node
// trivia-gallery's demo saves (plan 100): built with the engine on the es pool, made-up players. TRIVIA_DEMO=1: the demo's
// pool (plan 176), only the saves its shots need.
// Usage: node authoring/tools/gallery_saves.mjs <ui locale> → JSON {saves: {name: save}, meta: {name: {...}}} on stdout.
import { DEFAULT_AGE_GROUP, QUESTION_MS } from "../../app/client/src/engine/choice.ts";
import { BADGE_NAMES, catchUp, emptyCareer, SCORE_MILESTONES } from "../../app/client/src/engine/career.ts";
import { MODES, answer, claim, expire, newSession, pick, show, view } from "../../app/client/src/engine/game.ts";
import { baseSave, earned, EXTRA_PLAYERS, checkVersion, io, latestState, PLAYERS, playTo, rightOf, SOME, withExtraPlayers } from "./demo_saves.mjs";
import { loadData } from "./engine_data.mjs";

const ui = process.argv[2];
if (!ui) throw new Error("usage: gallery_saves.mjs <ui locale>");
const DEMO = process.env.TRIVIA_DEMO === "1";
const data = loadData("es", undefined, DEMO);

/** Image questions with hints first: no video or audio waiting on the screen, Soplo has something to show. */
function best(ids) {
  const score = (id) => {
    const q = data.byId.get(id);
    return (q.media.type === "image" ? 2 : 0) + (q.hints.length ? 1 : 0);
  };
  return ids.reduce((b, id) => (score(id) > score(b) ? id : b));
}

// Every mode's rules seen: the other shots walk past the Rules screen (task 2460); `saves.rules` has none seen.
const base = () => ({ ...baseSave(ui, "es"), rules_seen: MODES });

/** `player` plays to `level` (the levels below won); `onQuestion`: its best card picked, every joker playable first. */
function play(save, player, level, opts, onQuestion) {
  save = playTo(data, save, player, level, opts);
  if (!onQuestion) return save;
  const { options } = latestState(save);
  const picked = options.map((id) => pick(structuredClone(save), data, io(), options.indexOf(id)).save);
  const allJokers = (s) => Object.values(view(s, data, io()).jokers).every((j) => j.available);
  const ok = options.filter((_, i) => allJokers(picked[i]));
  return picked[options.indexOf(best(ok.length ? ok : options))];
}

/** History: a won and a lost game, so Player, Victory and Wrong have counts to show. */
function history() {
  let save = play(base(), PLAYERS[1], 13, { mode: "solo" });
  save = play(save, PLAYERS[2], 3, { mode: "solo" }, true);
  ({ save } = answer(save, data, io(), (rightOf(data, save) + 1) % latestState(save).answers.length));
  return save;
}

const flagged = (save, ids) => {
  for (const [i, id] of ids.entries()) {
    const q = data.byId.get(id);
    save.flags[id] = {
      flagged_on: `2026-10-1${i}T20:00:00`, player: PLAYERS[i], level: 3 + i, note: i ? "" : "?", locale: "es",
      shown: { question: q.question, answer: q.answer, wrong_answers: q.wrong_answers },
      ...(i ? { reported_on: "2026-10-12T21:00:00" } : {}),
    };
  }
  return save;
};

const saves = {};
const meta = {};
const done = history();
saves.base = done;
saves.rules = { ...structuredClone(done), rules_seen: [] };

// Gamemaster mode on a question at level 4: Esc cheats, jokers, flag dialog.
saves.question = play(structuredClone(done), PLAYERS[0], 4, { mode: "gamemaster" }, true);
meta.question = { right: rightOf(data, saves.question) };
// Solo on a question: the Esc menu's read-only budget, a correct answer.
saves.solo = play(structuredClone(done), PLAYERS[0], 5, { mode: "solo" }, true);
meta.solo = { right: rightOf(data, saves.solo) };
// The last level's question: victory.
saves.final = play(structuredClone(done), PLAYERS[0], 12, { mode: "solo" }, true);
meta.final = { right: rightOf(data, saves.final) };
// A table at level 3, gamemaster mode: «Difficulty and bundles».
saves.table = play(structuredClone(done), PLAYERS[0], 3, { mode: "gamemaster" });
if (DEMO) {
  checkVersion(saves.base);
  checkVersion(saves.table);
  const out = JSON.stringify({ saves: { base: saves.base, table: saves.table }, meta, players: PLAYERS });
  process.stdout.write(out, () => process.exit(0)); // flushed first: a pipe truncates at exit
  await new Promise(() => {});
}
// Flags for the flag list.
saves.flags = flagged(structuredClone(saves.question), data.pool.slice(0, 2).map((q) => q.id));
// A UI language with a pool of its own plays it (its game locale, decision 865), so these three also mark and block from it.
const lpool = (loadData(ui) ?? data).pool;
const midlevels = ui === "es" ? [] : lpool.filter((q) => q.bundle === "base" && q.difficulty >= 5 && q.difficulty <= 9).slice(1);
// A game on base + colombia, every colombia question seen: the supply notice before level 1.
saves.seen = play(structuredClone(done), PLAYERS[0], 1, { mode: "solo", bundles: ["base", "colombia"] }, true);
({ save: saves.seen } = answer(saves.seen, data, io(), (rightOf(data, saves.seen) + 1) % latestState(saves.seen).answers.length));
saves.seen.seen.push(...data.pool.filter((q) => q.bundle === "colombia").concat(midlevels)
  .map((q) => ({ question_id: q.id, game_id: 0, seen_on: "2026-10-01T20:00:00" })));
// Every question blocked: the start reason on Bundles (no question for the choice).
saves.blocked = structuredClone(done);
saves.blocked.blocked = [...new Set([...data.pool, ...lpool].map((q) => q.id))];
// All but a few blocked: short supply, the report on Bundles.
saves.short = structuredClone(done);
saves.short.blocked = [...new Set([...data.pool.slice(40), ...lpool.slice(40)].map((q) => q.id))];

// Every theme bundle on beside base, a theme question on screen (plan 185): Bundles, the category joker's headers, the
// splash's mark. No theme bundle with questions in the data: no save, the shots skip.
const themes = data.bundles.filter((b) => b.kind === "theme" && data.pool.some((q) => q.bundle === b.id)).map((b) => b.id);
if (themes.length) {
  const opts = { mode: "gamemaster", bundles: ["base", ...themes] };
  // The first level (from 4 on) whose table offers a theme question.
  let at, own = [];
  for (let level = 4; level < 9 && !own.length; level++) {
    at = playTo(data, structuredClone(done), PLAYERS[0], level, opts);
    own = latestState(at).options.filter((id) => themes.includes(data.byId.get(id).bundle));
  }
  const { options } = latestState(at);
  if (own.length) {
    saves.topics = pick(structuredClone(at), data, io(), options.indexOf(best(own))).save;
    meta.topics = { right: rightOf(data, saves.topics) };
    // The game lost: Start offers a new one, Bundles opens with these bundles on.
    ({ save: saves["topics-lost"] } = answer(structuredClone(saves.topics), data, io(), (meta.topics.right + 1) % latestState(saves.topics).answers.length));
  }
}

// Careers of every player (plan 197): some badges, all of them, turned off. Shown marks set: no celebration. The games
// counted first (catchUp), so the page's backfill adds nothing; `fn(career, player)`.
const withCareer = (save, fn) => {
  save = catchUp(structuredClone(save), data);
  for (const p of save.players) p.career = fn(emptyCareer(), p.name);
  return save;
};
saves["career"] = withCareer(done, (c) => ({ ...c, score: 312, ranks: [5, 6, 6], badges: earned(SOME) }));
saves["career-full"] = withCareer(done, (c) => ({ ...c, score: 120000, ranks: [14, 15, 15], badges: earned(BADGE_NAMES) }));
saves["career-off"] = withCareer(done, (c) => ({ ...c, off: true, badges: earned(SOME) }));
meta.career = meta["career-full"] = meta["career-off"] = { right: 0 };

// Eight known names: the Join screen with up to eight seats.
saves.crowd = withExtraPlayers(structuredClone(done));
// A running round-robin co-op session of three: Start's resume line, the Esc menu. `bound`: the seats' devices
// (pad 0, pad 1, keyboard and mouse), written to sessionStorage by the page (plan 161).
saves.session = newSession(structuredClone(done), data, io(), PLAYERS.slice(0, 3), { mode: "rr-coop" }).save;
meta.session = { id: saves.session.games.at(-1).id, bound: [{ pad: 0 }, { pad: 1 }, "kbm"] };

// Start's resume chips (task 2271): 2 timed seats (the names of task 2398's report), 5 seats, and 8 seats (the Join screen's list) with one very long name.
const LONG = "Maximiliana Wolfeschlegelstein"; // 30 letters, the name cap
saves["session-2"] = newSession(structuredClone(done), data, io(), ["Team Awesome Sauce", "Just Here for Snacks"], { mode: "timed" }).save;
saves["session-5"] = newSession(structuredClone(done), data, io(), PLAYERS, { mode: "rr-competitive" }).save;
{
  const crowd = structuredClone(saves.crowd);
  crowd.players[3].name = LONG;
  saves["session-8"] = newSession(crowd, data, io(), [...PLAYERS, ...EXTRA_PLAYERS].map((n, i) => (i === 3 ? LONG : n)), { mode: "timed" }).save;
}
meta["session-2"] = { id: saves["session-2"].games.at(-1).id, bound: [{ pad: 0 }, "kbm"] };
meta["session-5"] = { id: saves["session-5"].games.at(-1).id, bound: [{ pad: 0 }, { pad: 1 }, { pad: 2 }, { pad: 3 }, "kbm"] };
meta["session-8"] = { id: saves["session-8"].games.at(-1).id, bound: [...Array.from({ length: 7 }, (_, i) => ({ pad: i })), "kbm"] };

// Round-robin scenes (plans 163, 165): built with the engine's session actions, one acting seat per call.
const gameRow = (save) => save.games.at(-1);
const turnOf = (save) => gameRow(save).turn;
/** The seat's own game in rr-competitive, else the shared one. */
const seatState = (save, seat) => gameRow(save).seats[seat].state ?? gameRow(save).state;
const rightIn = (save, seat) => {
  const st = seatState(save, seat);
  return st.answers.indexOf(data.byId.get(st.current).answer);
};

/** The turn seat picks card 0 and answers: right, or wrong when `rightly` is false. */
function turnAnswers(save, rightly = true) {
  const seat = turnOf(save);
  ({ save } = pick(save, data, io(), 0, seat));
  const right = rightIn(save, seat);
  ({ save } = answer(save, data, io(), rightly ? right : (right + 1) % 4, seat));
  return save;
}

/** A session of `n` seats; each entry of `plan` is one answer by whoever has the turn (false: wrong). */
function session(mode, n, plan = [], opts = {}) {
  let save = newSession(structuredClone(done), data, io(), PLAYERS.slice(0, n), { mode, ...opts }).save;
  for (const rightly of plan) save = turnAnswers(save, rightly);
  return save;
}

/** The turn seat has its question on screen and keyboard and mouse (the clicks of the page) are its device; the
 * other seats hold pads (`bound` goes to sessionStorage, plan 161). */
function onQuestion(save) {
  const seat = turnOf(save);
  ({ save } = pick(save, data, io(), 0, seat));
  const n = gameRow(save).seats.length;
  let pad = 0;
  return { save, meta: { id: gameRow(save).id, right: rightIn(save, seat),
    bound: Array.from({ length: n }, (_, i) => (i === seat ? "kbm" : { pad: pad++ })) } };
}
/** The table of the turn seat, bound the same way. */
function onTable(save) {
  const n = gameRow(save).seats.length;
  let pad = 0;
  return { save, meta: { id: gameRow(save).id, bound: Array.from({ length: n }, (_, i) => (i === turnOf(save) ? "kbm" : { pad: pad++ })) } };
}
const scene = (name, { save, meta: m }) => ((saves[name] = save), (meta[name] = m));
const rounds = (n, rightly = true) => Array(n).fill(rightly);

// rr-coop: level 4 after three answers (a table: Level, Select); its question (Correct, the team's loss); the last level.
scene("coop", onTable(session("rr-coop", 3, rounds(3))));
scene("coop-q", onQuestion(session("rr-coop", 3, rounds(3))));
scene("coop-q12", onQuestion(session("rr-coop", 3, rounds(11))));
// rr-competitive: three seats, the second one out after a wrong answer; level 3 for the others.
const mixed = [true, false, true, true, true, true];
scene("comp", onTable(session("rr-competitive", 3, mixed)));
scene("comp-q", onQuestion(session("rr-competitive", 3, rounds(1))));
// Seat 0 on the last level of its own game (the others each answered 11 times).
scene("comp-q12", onQuestion(session("rr-competitive", 3, rounds(33))));
// Two seats: the second one's question, a wrong answer leaves the first one standing.
scene("comp-last", onQuestion(session("rr-competitive", 2, rounds(5))));

// Endless rr-competitive (task 2458): the standings after a question. Seats 0, 1, 2 answer in turn; `endless-q` has seat 1's
// question on screen: right climbs past seat 0 (rank change); `endless-tie` ends equal after seat 0 answered wrong.
const endlessSession = (n, plan) => session("rr-competitive-endless", n, plan);
scene("endless-q", onQuestion(endlessSession(3, [true, false, true, false])));
scene("endless-tie", onQuestion(endlessSession(3, [true, true])));
if (process.env.PROBE) for (const k of ["endless-q", "endless-tie"]) console.error(k, JSON.stringify(view(saves[k], data, io()).session.seats.map((x) => [x.points, x.rank])), "turn", turnOf(saves[k]));

// Celebrations (task 1990): the last level's question; its win finishes the 20th game of the age group (one new
// badge), or 12 badges wait from before; a co-op session whose first and third seats have new badges. Score badges up
// to 2500 held, so the last answer reaches no new one.
const SCORED = SCORE_MILESTONES.filter((n) => n <= 2500).map((n) => `CAREER_SCORE_${n}`);
const HELD = [...SOME.filter((n) => !n.startsWith("CAREER_SCORE_")), ...SCORED];
const careerAt = (badges, more = {}) => (c) => ({ ...c, score: 3000, ...more, badges: { ...earned(HELD), ...badges } });
const groupOf = (save) => gameRow(save).state.settings.age_group ?? DEFAULT_AGE_GROUP;
saves["career-new"] = withCareer(saves.final, careerAt({}, { years: { [groupOf(saves.final)]: 19 } }));
const MANY = BADGE_NAMES.filter((n) => !HELD.includes(n)).slice(0, 12);
saves["career-new-many"] = withCareer(saves.final, careerAt(earned(MANY, false)));
meta["career-new"] = meta["career-new-many"] = meta.final;
const NEW_BY_SEAT = [["CAREER_ARTS_ELEMENTARY"], [], ["CAREER_GEOGRAPHY_ELEMENTARY", "CAREER_MEDIA_ELEMENTARY"]];
saves["career-new-session"] = withCareer(saves["coop-q12"], (c, name) => careerAt(earned(NEW_BY_SEAT[PLAYERS.indexOf(name)] ?? [], false))(c));
meta["career-new-session"] = { ...meta["coop-q12"], third: PLAYERS[2] };

// Timed scenes (plans 164, 165): every action at an explicit epoch ms; `meta.now` the last one, the page clock is set
// from it (plus the seconds a shot needs).
let ms = Date.UTC(2026, 9, 13, 20);
const tio = (dt) => ({ ...io(), ms: (ms += dt) });
const timedRight = (save) => {
  const st = gameRow(save).state;
  return st.answers.indexOf(data.byId.get(st.current).answer);
};
/** The question fades in a second after the last action: its 30 s run. */
const shown = (save) => show(save, data, tio(1000)).save;
/** Unclaimed: its 30 s run out. */
const timeUp = (save) => expire(shown(save), data, tio(QUESTION_MS + 1000)).save;
/** `seat` claims after 3 s and answers a second later: right, or wrong (out) when `rightly` is false. */
function claims(save, seat, rightly = true) {
  save = claim(shown(save), data, tio(3000), seat).save;
  return answer(save, data, tio(1000), (timedRight(save) + (rightly ? 0 : 1)) % 4, seat).save;
}
/** A timed session of `n` seats; `steps` run in order on it; `long`: that seat's name is LONG (8 known names). */
function timedSession(n, steps, long = -1, mode = "timed") {
  const base = structuredClone(long < 0 ? done : saves.crowd);
  const names = [...PLAYERS, ...EXTRA_PLAYERS].slice(0, n).map((x, i) => (i === long ? LONG : x));
  if (long >= 0) base.players.find((p) => p.name === [...PLAYERS, ...EXTRA_PLAYERS][long]).name = LONG;
  let save = newSession(base, data, tio(0), names, { mode }).save;
  for (const step of steps) save = step(save);
  return save;
}
/** Seat 0 is keyboard and mouse, the others hold pads. */
const timedScene = (save, extra = {}) => ({
  save, meta: { id: gameRow(save).id, now: ms, bound: gameRow(save).seats.map((_, i) => (i ? { pad: i - 1 } : "kbm")), ...extra },
});
const by = (seat, rightly) => (s) => claims(s, seat, rightly);
const round = (...steps) => steps;

// Four seats, round 1: Max out (wrong), Luna and Mateo right, the last question on screen: Sofía's last chance.
scene("timed-q", timedScene(timedSession(4, round(by(3, false), by(0), by(1), shown))));
// Three seats: Sofía answered nothing in rounds 1 and 2 and lost a heart at each round end; round 3: her last chance on her last heart.
scene("timed-heart", timedScene(timedSession(3, [
  ...round(by(0), by(1), timeUp), ...round(by(0), by(1), timeUp), ...round(by(0), by(1), shown),
])));
// Four seats, Luna out, then two idle rounds: the other three are on one heart each, round 3's last question on screen.
scene("timed-risk", timedScene(timedSession(4, [...round(by(0, false), timeUp, timeUp, timeUp), ...round(timeUp, timeUp, timeUp), ...round(timeUp, timeUp, shown)])));
// Three seats, nobody answered round 1 (task 2412): its last question on screen; its time-out ends the round, every heart cracks, red frame.
scene("timed-idle", timedScene(timedSession(3, round(timeUp, timeUp, shown))));
// Two seats right every round up to round 12: the sudden-death round screen; its question claimed by Luna.
const toTwelve = Array.from({ length: 11 }, () => round(by(0), by(1))).flat();
scene("timed-12", timedScene(timedSession(2, toTwelve)));
const last = claim(shown(saves["timed-12"]), data, tio(3000), 0).save;
scene("timed-12-claim", timedScene(last, { right: timedRight(last) }));
// Endless simultaneous (task 2476): points beside the hearts, the standings after a question, no round 12.
// Four seats, round 1: Max wrong (−1), Luna and Mateo right, the last question on screen (Sofía claims it in the shot).
const endlessTimed = (n, steps) => timedSession(n, steps, -1, "timed-endless");
const endlessQ = endlessTimed(4, round(by(3, false), by(0), by(1), shown));
scene("timed-endless-q", timedScene(endlessQ, { right: timedRight(endlessQ) }));
// Three seats: Sofía answered nothing in rounds 1 and 2 (a heart lost each); round 3: her last heart pulses.
scene("timed-endless-heart", timedScene(endlessTimed(3, [
  ...round(by(0), by(1), timeUp), ...round(by(0), by(1), timeUp), ...round(by(0), by(1), shown),
])));
// Two seats: Luna answers right and Max nothing for three rounds; the last question's time-out ends the game.
scene("timed-endless-end", timedScene(endlessTimed(2, [...round(by(0), timeUp), ...round(by(0), timeUp), by(0), shown])));
// Three seats, nobody answered rounds 1 and 2; round 3's last question on screen: its time-out takes the last hearts (nobody wins).
scene("timed-endless-risk", timedScene(endlessTimed(3, [...round(timeUp, timeUp, timeUp), ...round(timeUp, timeUp, timeUp), ...round(timeUp, timeUp, shown)])));
// Decision 774: equal seat cards with one name at the cap (Mateo's seat), 4 and 8 seats; the nobody-wins and victory
// screens with 8.
scene("timed-q-long", timedScene(timedSession(4, round(by(3, false), by(0), by(1), shown), 1)));
scene("timed-q8", timedScene(timedSession(8, round(by(7, false), by(0), by(1), shown), 3)));
const idle = (n) => Array.from({ length: n }, () => timeUp);
scene("timed-risk8", timedScene(timedSession(8, [...round(by(0, false), ...idle(7)), ...round(...idle(7)), ...round(...idle(6), shown)], 3)));
const last8 = claim(shown(timedSession(8, Array.from({ length: 11 }, () => round(...Array.from({ length: 8 }, (_, i) => by(i)))).flat(), 3)), data, tio(3000), 0).save;
scene("timed-12-claim8", timedScene(last8, { right: timedRight(last8) }));

// Plan 214: a picture behind the question, blurred until the answer: a decorative image, an audio question's background.
const blurredQ = {
  decorative: data.pool.find((q) => q.media.type === "image" && q.media.role === "decorative" && q.media.file_url),
  audio: data.pool.find((q) => q.media.type === "audio" && q.media.file_url && q.background?.file_url),
};
/** `qid` forced onto the question on screen (the answers in pool order). */
const force = (state, qid) => {
  const q = data.byId.get(qid);
  Object.assign(state, { current: qid, answers: [q.answer, ...q.wrong_answers], hints_shown: 0 });
};
for (const [kind, q] of Object.entries(blurredQ)) {
  if (!q) continue;
  const at = playTo(data, structuredClone(done), PLAYERS[0], 4, { mode: "gamemaster" });
  latestState(at).options[0] = q.id;
  saves[`blurred-${kind}`] = pick(at, data, io(), 0).save;
  meta[`blurred-${kind}`] = { right: rightOf(data, saves[`blurred-${kind}`]) };
}
if (blurredQ.decorative) {
  // Timed: Sofía claims and answers; the picture is the decorative one.
  let save = timedSession(4, round(by(3, false), by(0), by(1), shown));
  force(gameRow(save).state, blurredQ.decorative.id);
  scene("timed-blurred", timedScene(save, { right: timedRight(save) }));
}

// The score after an answer (task 1993): careers with a few thousand points on the solo question, the co-op question
// and the timed question (Sofía's claim, right pick known).
const scored = (save) => withCareer(save, (c) => ({ ...c, score: 1840, badges: earned(SOME) }));
saves["solo-score"] = scored(saves.solo);
saves["coop-q-score"] = scored(saves["coop-q"]);
saves["timed-q-score"] = scored(saves["timed-q"]);
meta["solo-score"] = meta.solo;
meta["coop-q-score"] = meta["coop-q"];
meta["timed-q-score"] = { ...meta["timed-q"], right: timedRight(saves["timed-q"]) };

// The rank at a finished game (task 1994): past ranks before the solo win (crosses a whole number), the solo loss (down),
// the co-op win (three seats: low, high, a first rank) and a first finished game.
const ranked = (save, ranks) => withCareer(save, (c, name) => careerAt({}, { ranks: ranks[PLAYERS.indexOf(name)] ?? [] })(c));
saves["final-rank"] = ranked(saves.final, [[4, 5, 5, 6, 6, 7]]);
saves["solo-rank"] = ranked(saves.solo, [[9, 10, 10, 11, 11]]);
saves["coop-q12-rank"] = ranked(saves["coop-q12"], [[5, 6, 6], [10, 11, 12, 12], []]);
saves["solo-rank-first"] = ranked(saves.solo, []);
meta["final-rank"] = meta.final;
meta["solo-rank"] = meta["solo-rank-first"] = meta.solo;
meta["coop-q12-rank"] = meta["coop-q12"];

for (const s of Object.values(saves)) checkVersion(s);
process.stdout.write(JSON.stringify({ saves, meta, players: [...PLAYERS, ...EXTRA_PLAYERS] }));
