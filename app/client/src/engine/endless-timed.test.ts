// timed-endless (task 2475; decisions 871–875): points race, hearts, one shared skill ladder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { earned, qualifies, towerWin } from "./achievements.ts";
import { gameAction } from "./api.ts";
import { buildTelemetry } from "./telemetry.ts";
import * as game from "./game.ts";
import { seededRng } from "./rng.ts";
import { emptySave, engineData, type EngineData, type SaveData } from "./state.ts";
import { realAgeGroups, realBundles, realCategories, realPool } from "./test/fixtures.ts";

const io = (seed: number) => ({ rng: seededRng(seed), now: "2026-12-10T00:00:00Z" });
const data: EngineData = engineData(realPool(), realCategories(), realBundles(), realAgeGroups());
const row = (save: SaveData) => save.games.at(-1)!;
const T0 = Date.parse("2026-12-10T00:00:00Z");
let step = 0;
let clock = T0;

/** The client's `show`, sent at once when a new question is drawn (decision 296). */
const shown = (save: SaveData, ms: number): SaveData =>
  row(save).state.timed?.shown_at === null && row(save).result === null ? gameAction(save, data, { ...io(++step), ms }, "show", {}).save : save;
function act(save: SaveData, action: string, body: Record<string, unknown>, ms = (clock += 1000)): { save: SaveData; error?: string } {
  const r = gameAction(save, data, { ...io(++step), ms }, action, body);
  if (r.status === 200) return { save: shown(r.save, ms) };
  return { save, error: (r.body as { error: string }).error };
}
const start = (players = ["Ana", "Ben", "Cleo"]): SaveData => {
  clock = T0;
  const r = gameAction(emptySave(), data, { ...io(7), ms: T0 }, "new", { players, mode: "timed-endless", bundles: ["base"], dev: true });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return shown(r.save, T0);
};
const flow = (save: SaveData) => row(save).state.timed!;
const ladder = (save: SaveData) => row(save).state.endless!;
const current = (save: SaveData) => data.byId.get(row(save).state.current!)!;
const correct = (save: SaveData) => row(save).state.answers.indexOf(current(save).answer);
const wrongOf = (save: SaveData) => [0, 1, 2, 3].find((i) => i !== correct(save))!;
const points = (save: SaveData) => row(save).seats!.map((s) => s.points);
const lives = (save: SaveData) => row(save).seats!.map((s) => s.lives);
const seats = (save: SaveData) => game.view(save, data, { ...io(0), ms: clock })!.session!.seats;
const claimAnswer = (save: SaveData, seat: number, ok: boolean): SaveData =>
  act(act(save, "claim", { seat }).save, "answer", { seat, index: ok ? correct(save) : wrongOf(save) }).save;
const unclaimed = (save: SaveData): SaveData => act(save, "expire", {}, (clock = flow(save).shown_at! + game.QUESTION_MS + 1)).save;
const timeout = (save: SaveData, seat: number): SaveData => {
  save = act(save, "claim", { seat }).save;
  return act(save, "expire", {}, (clock = flow(save).claim!.at + game.CLAIM_MS + 1)).save;
};

test("timed-endless: a session of its own, no age group, no jokers, difficulties 1..15, one shared ladder", () => {
  assert.ok(game.MODES.includes("timed-endless"));
  assert.equal(game.BUILT_MODES.includes("timed-endless"), game.BUILT_MODES.includes("timed"));
  assert.ok(game.isSession("timed-endless") && game.isEndlessMode("timed-endless") && game.baseMode("timed-endless") === "timed");
  const save = start();
  const r = row(save);
  assert.equal(r.state.settings.mode, "timed-endless");
  assert.equal(r.state.settings.age_group, undefined);
  assert.equal(r.state.settings.levels, game.DIFFICULTY_MAX);
  assert.equal(r.state.settings.endless, undefined);
  assert.deepEqual(r.state.endless, { skill: 1, points: 0, right_streak: 0, wrong_streak: 0, answered: 0 });
  assert.deepEqual(r.seats!.map((s) => [s.points, s.lives, s.state]), [[0, 3, undefined], [0, 3, undefined], [0, 3, undefined]]);
  assert.deepEqual([r.state.level, flow(save).round, flow(save).round_size], [1, 1, 3]);
  assert.equal(current(save).difficulty, 1);
  assert.ok(Object.values(r.state.settings.jokers).every((n) => n === 0));
  const refuse = (body: Record<string, unknown>) =>
    gameAction(emptySave(), data, io(1), "new", { players: ["A", "B"], mode: "timed-endless", dev: true, ...body });
  assert.equal(refuse({ jokers: { hint: 1 } }).status === 200, false);
  assert.equal((refuse({ endless: true }).body as { error: string }).error, "endless_invalid");
  assert.equal(act(save, "joker", { joker: "hint", seat: 0 }).error, "timed_no_jokers");
  // the supply check covers difficulty 1..15, one question per player and level
  assert.equal(game.sessionSupply(emptySave(), data, "timed-endless", { ...game.defaultChoice(data), bundles: ["base"], difficulty: { start: 1, end: 15 }, levels: 15 } as never, 3).ok, true);
});

test("timed-endless: right d², wrong and run-out −1 without dropping out, unclaimed a miss for the ladder only", () => {
  let save = start();
  const d1 = current(save).difficulty;
  save = claimAnswer(save, 0, true);
  assert.deepEqual(points(save), [d1 ** 2, 0, 0]);
  assert.deepEqual([ladder(save).skill, ladder(save).right_streak, ladder(save).points], [1.5, 1, 0]);
  assert.equal(row(save).state.level, 2); // the next question at the ladder's difficulty
  assert.equal(current(save).difficulty, 2);
  assert.deepEqual(flow(save).round_correct, [0]);

  save = claimAnswer(save, 1, false); // decision 873: the question ends, the next comes
  assert.deepEqual(points(save), [d1 ** 2, -1, 0]);
  assert.equal(row(save).seats![1].out, undefined);
  assert.equal(row(save).state.last!.correct, false);
  assert.equal(row(save).state.last!.seat, 1);
  assert.deepEqual([ladder(save).skill, ladder(save).wrong_streak], [1, 1]);
  assert.equal(flow(save).round_done, 2);

  save = timeout(save, 2); // the claim ran out: a wrong answer
  assert.deepEqual(points(save), [d1 ** 2, -1, -1]);
  assert.equal(row(save).state.history.at(-1)!.timeout, true);
  assert.equal(row(save).seats![2].out, undefined);
  // round 1 over: only Ana answered right (decision 871: a wrong answer doesn't save the heart)
  assert.deepEqual(lives(save), [3, 2, 2]);
  assert.deepEqual([flow(save).round, flow(save).round_size, flow(save).round_done, flow(save).round_correct], [2, 3, 0, []]);

  const before = points(save);
  const skill = ladder(save).skill;
  save = unclaimed(save); // decision 874: nobody claiming is a miss
  assert.equal(row(save).state.history.at(-1)!.unclaimed, true);
  assert.deepEqual(points(save), before);
  assert.equal(ladder(save).skill, Math.max(1, skill - 1.5)); // the third miss in a row
  assert.equal(ladder(save).answered, 4);
});

test("timed-endless: hearts go for rounds without a right answer; the last seat in wins; points stay; no round 12", () => {
  let save = start();
  // Ana answers right every round, Ben and Cleo never: three rounds take their hearts
  for (let round = 1; round <= 3; round++) {
    save = claimAnswer(save, 0, true);
    save = claimAnswer(save, 1, round !== 1); // Ben right once, in rounds 2 and 3
    if (row(save).result === null) save = unclaimed(save);
  }
  assert.deepEqual(lives(save), [3, 2, 0]);
  assert.equal(row(save).seats![2].out, true);
  assert.equal(row(save).seats![2].result, "lost");
  assert.equal(row(save).result, null);
  assert.equal(flow(save).round_size, 2);
  const cleo = row(save).seats![2].points;
  // on and on past round 12: no sudden death
  while (flow(save).round! <= 13) {
    save = claimAnswer(save, 0, true);
    save = claimAnswer(save, 1, true);
  }
  assert.equal(row(save).result, null);
  assert.equal(game.view(save, data, { ...io(0), ms: clock })!.session!.timed!.sudden_death, false);
  assert.equal(game.view(save, data, { ...io(0), ms: clock })!.session!.timed!.round, 14);
  assert.ok(row(save).state.level <= game.DIFFICULTY_MAX);
  // Ben stops answering: two rounds take his last two hearts, Ana is the last one in
  for (let round = 0; round < 2; round++) {
    save = claimAnswer(save, 0, true);
    save = unclaimed(save);
  }
  assert.equal(row(save).result, "won");
  assert.equal(row(save).state.phase, "won");
  assert.deepEqual(row(save).seats!.map((s) => s.result), ["won", "lost", "lost"]);
  assert.equal(row(save).seats![2].points, cleo);
  assert.deepEqual(seats(save).map((s) => s.status), ["won", "lost", "lost"]);
  assert.equal(seats(save)[0].rank, 1);
});

test("timed-endless: a seat out never ranks first, the others by points, ties shared (decision 875)", () => {
  let save = start(["Ana", "Ben", "Cleo", "Dani"]);
  // round 1: Ana scores, Ben and Cleo miss, Dani claims nothing
  save = claimAnswer(save, 0, true);
  save = claimAnswer(save, 1, false);
  save = claimAnswer(save, 2, false);
  save = unclaimed(save);
  assert.deepEqual(seats(save).map((s) => [s.points, s.rank, s.lives]), [[1, 1, 3], [-1, 3, 2], [-1, 3, 2], [0, 2, 2]]);
  // Ana out with the most points; Ben and Cleo the best still in
  const last = save.games.length - 1;
  const out = { lives: 0, out: true as const, result: "lost" as const };
  save = { ...save, games: save.games.map((g, i) => (i !== last ? g : {
    ...g, seats: g.seats!.map((s, j) => ({ ...s, points: [500, 10, 10, 4][j], ...(j === 0 ? out : {}) })),
  })) };
  assert.deepEqual(seats(save).map((s) => [s.status, s.rank]), [["lost", 3], ["playing", 1], ["playing", 1], ["playing", 4]]);
});

test("timed-endless: everyone dropping out at once: nobody wins, ranks by points; quitting ends it too", () => {
  let save = start(["Ana", "Ben"]);
  save = claimAnswer(save, 0, true); // difficulty 1
  save = claimAnswer(save, 1, true); // difficulty 2
  assert.deepEqual(lives(save), [3, 3]);
  while (row(save).result === null) save = unclaimed(save);
  assert.equal(row(save).result, "lost");
  assert.equal(row(save).state.phase, "lost");
  assert.deepEqual(row(save).seats!.map((s) => [s.out, s.result, s.points]), [[true, "lost", 1], [true, "lost", 4]]);
  assert.deepEqual(seats(save).map((s) => s.rank), [2, 1]);

  let quit = start();
  quit = claimAnswer(quit, 2, true);
  quit = act(quit, "abandon", {}).save;
  assert.equal(row(quit).result, "abandoned");
  assert.deepEqual(seats(quit).map((s) => s.rank), [2, 2, 1]);
});

test("timed-endless: the pause stops the clock as in timed", () => {
  let save = start();
  save = act(save, "claim", { seat: 0 }, T0 + 2000).save;
  save = act(save, "pause", {}, T0 + 3000).save;
  for (const a of ["claim", "answer", "expire"]) assert.equal(act(save, a, { seat: 0, index: 0 }, T0 + 99000).error, "paused");
  save = act(save, "resume", {}, T0 + 60000).save;
  assert.equal(flow(save).claim!.at, T0 + 2000 + 57000);
  assert.equal(act(save, "expire", {}, T0 + 59000 + game.CLAIM_MS).error, "not_expired");
  save = act(save, "answer", { seat: 0, index: correct(save) }, T0 + 59000 + game.CLAIM_MS).save;
  assert.equal(row(save).seats![0].points, 1);
});

test("timed-endless: an own mode for seen, telemetry and achievements; no win achievement, no tower win", () => {
  let save = start(["Ana", "Ben"]);
  save = claimAnswer(save, 0, true);
  const q = row(save).state.history[0].question_id;
  assert.ok(save.seen.some((s) => s.question_id === q && s.game_id === row(save).id));
  save = start(["Ana", "Ben"]);
  for (let n = 0; n < 6 && row(save).result === null; n++) save = n % 2 ? unclaimed(save) : claimAnswer(save, 0, true);
  assert.equal(row(save).result, "won");
  assert.equal(towerWin(row(save)), null);
  assert.equal(qualifies(row(save)), false);
  assert.equal(earned(save, data).some((a) => a.startsWith("WIN") || a === "FIRST_WIN"), false);
  const [g] = buildTelemetry(save, { games: [], index: [] }, new Map(), new Map([[data.locale, data]]), false).games;
  assert.deepEqual([g.mode, g.result, g.players, Object.values(g.jokers).every((n) => n === 0)], ["timed-endless", "won", 2, true]);
});
