import { test } from "node:test";
import assert from "node:assert/strict";
import { gameAction } from "./api.ts";
import * as game from "./game.ts";
import { seededRng } from "./rng.ts";
import { emptySave, engineData, type EngineData, type SaveData } from "./state.ts";
import { realAgeGroups, realBundles, realCategories, realPool } from "./test/fixtures.ts";

const io = (seed: number) => ({ rng: seededRng(seed), now: "2026-12-10T00:00:00Z" });
const data: EngineData = engineData(realPool(), realCategories(), realBundles(), realAgeGroups());
const row = (save: SaveData) => save.games.at(-1)!;
let step = 0;
const act = (save: SaveData, action: string, body: Record<string, unknown>): SaveData => {
  const r = gameAction(save, data, io(++step), action, body);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return r.save;
};
const start = (mode: string): SaveData => act(emptySave(), "new", { players: ["Ana", "Ben", "Cleo"], mode: `${mode}-endless`, bundles: ["base"], dev: true });
const turn = (save: SaveData, right: boolean): SaveData => {
  const seat = row(save).turn!;
  save = act(save, "pick", { index: 0, seat });
  const s = row(save).seats![seat].state ?? row(save).state;
  const i = s.answers.indexOf(data.byId.get(s.current!)!.answer);
  return act(save, "answer", { index: right ? i : [0, 1, 2, 3].find((k) => k !== i)!, seat });
};
const seats = (save: SaveData) => game.view(save, data, io(0))!.session!.seats;

test("endless rr-coop: one team skill and points, turns rotate, a miss never ends it", () => {
  let save = start("rr-coop");
  for (let n = 0; n < 40; n++) {
    assert.equal(row(save).turn, n % 3);
    save = turn(save, n % 5 !== 4);
  }
  const v = game.view(save, data, io(0))!;
  assert.equal(row(save).result, null);
  assert.equal(row(save).seats!.every((s) => !s.out && s.state === undefined), true);
  assert.equal(v.endless!.answered, 40);
  assert.deepEqual(new Set(seats(save).map((s) => s.points)).size, 1);
  assert.deepEqual(seats(save).map((s) => s.rank), [1, 1, 1]);
  assert.equal(seats(save)[0].points, v.endless!.points);
});

test("endless rr-competitive: own skill and points per seat, the table at the average, ties share the rank", () => {
  let save = start("rr-competitive");
  assert.deepEqual(seats(save).map((s) => [s.points, s.rank]), [[0, 1], [0, 1], [0, 1]]);
  for (let n = 0; n < 4; n++) save = turn(save, n % 3 !== 1 || n > 3); // seat 0 right twice, seat 1 wrong, seat 2 right
  const sk = row(save).seats!.map((s) => s.state!.endless!.skill);
  const avg = Math.round(sk.reduce((a, b) => a + b) / 3);
  assert.equal(row(save).seats![row(save).turn!].state!.level, avg);
  assert.equal(row(save).seats![row(save).turn!].state!.options.length > 0, true);
  for (let n = 0; n < 40; n++) save = turn(save, n % 4 !== 3);
  assert.equal(row(save).result, null);
  assert.equal(row(save).seats!.some((s) => s.out), false);
  const s = seats(save);
  for (const x of s) assert.equal(x.rank, 1 + s.filter((y) => y.points! > x.points!).length);
});

test("endless rr-competitive: only the answering seat's skill and points change", () => {
  let save = start("rr-competitive");
  save = turn(save, true);
  const e = row(save).seats!.map((s) => s.state!.endless!);
  assert.deepEqual([e[0].answered, e[1].answered, e[2].answered], [1, 0, 0]);
  assert.equal(e[0].skill, 1.5);
  assert.deepEqual([e[1].skill, e[2].skill], [1, 1]);
  assert.equal(row(save).seats![1].state!.level, 1); // avg 1.17
});

test("endless: a session's supply covers all 15 difficulty levels; no endless timed yet", () => {
  const save = start("rr-coop");
  assert.equal(row(save).state.settings.levels, game.DIFFICULTY_MAX);
  assert.equal(game.supply(emptySave(), data, { ...game.defaultChoice(data), bundles: ["base"], difficulty: { start: 1, end: 15 }, levels: 15 } as never).ok, true);
  const r = gameAction(emptySave(), data, io(1), "new", { players: ["A", "B"], mode: "timed-endless", dev: true });
  assert.equal(r.status === 200, false);
});
