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
const correct = (save: SaveData) => row(save).state.answers.indexOf(data.byId.get(row(save).state.current!)!.answer);
const play = (save: SaveData, right: boolean): SaveData => {
  save = act(save, "pick", { index: 0 });
  const i = correct(save);
  return act(save, "answer", { index: right ? i : [0, 1, 2, 3].find((k) => k !== i)! });
};

test("endless: starts at difficulty 1 with 0 points; right answers climb, points are the career's d²", () => {
  let save = act(emptySave(), "new", { player: "Ana", mode: "endless", bundles: ["base"] });
  let v = game.view(save, data, io(0))!;
  assert.deepEqual([v.endless!.points, v.endless!.difficulty, v.level], [0, 1, 1]);
  let points = 0;
  for (let n = 0; n < 4; n++) {
    save = act(save, "pick", { index: 0 });
    points += data.byId.get(row(save).state.current!)!.difficulty ** 2;
    save = act(save, "answer", { index: correct(save) });
  }
  v = game.view(save, data, io(0))!;
  assert.equal(row(save).result, null);
  assert.equal(v.endless!.points, points);
  assert.deepEqual([v.endless!.difficulty, v.level], [1 + 0.5 + 0.75 + 1 + 1.25, 5]);
});

test("endless: a wrong answer costs a point and drops the skill, never below 1; the game never ends", () => {
  let save = act(emptySave(), "new", { player: "Ana", mode: "endless", bundles: ["base"] });
  for (let n = 0; n < 3; n++) save = play(save, true);
  const high = game.view(save, data, io(0))!.endless!.difficulty;
  save = play(save, false);
  const v = game.view(save, data, io(0))!;
  assert.equal(v.endless!.difficulty, high - 1);
  for (let n = 0; n < 6; n++) save = play(save, false);
  const low = game.view(save, data, io(0))!;
  assert.equal(low.endless!.difficulty, 1);
  assert.equal(low.level, 1);
  assert.equal(row(save).result, null);
});

test("endless: skill tops out at the maximum; a mode, or a switch in gamemaster mode only (decision 868)", () => {
  let save = act(emptySave(), "new", { player: "Ana", mode: "endless", bundles: ["base"] });
  for (let n = 0; n < 25; n++) save = play(save, true);
  assert.equal(game.view(save, data, io(0))!.endless!.difficulty, game.DIFFICULTY_MAX);
  const r = gameAction(emptySave(), data, io(1), "new", { player: "Ana", mode: "solo", endless: true });
  assert.equal(r.status, 409);
  const g = gameAction(emptySave(), data, io(1), "new", { player: "Ana", mode: "gamemaster", endless: true, bundles: ["base"] });
  assert.equal(g.status, 200);
  assert.equal(game.view(g.save!, data, io(0))!.endless!.difficulty, 1);
});
