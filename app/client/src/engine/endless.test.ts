import { test } from "node:test";
import assert from "node:assert/strict";
import { gameAction } from "./api.ts";
import * as game from "./game.ts";
import { seededRng } from "./rng.ts";
import { parseSave } from "./save.ts";
import { emptySave, engineData, SAVE_VERSION, type EngineData, type SaveData } from "./state.ts";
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
  let save = act(emptySave(), "new", { player: "Ana", mode: "solo-endless", bundles: ["base"] });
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
  let save = act(emptySave(), "new", { player: "Ana", mode: "solo-endless", bundles: ["base"] });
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

test("endless: skill tops out at the maximum over dozens of answers", () => {
  let save = act(emptySave(), "new", { player: "Ana", mode: "solo-endless", bundles: ["base"] });
  for (let n = 0; n < 25; n++) save = play(save, true);
  assert.equal(game.view(save, data, io(0))!.endless!.difficulty, game.DIFFICULTY_MAX);
  for (let n = 0; n < 15; n++) save = play(save, n % 3 === 0);
  assert.equal(row(save).result, null);
  assert.equal(game.view(save, data, io(0))!.endless!.answered, 40);
  assert.equal(row(save).state.settings.endless, undefined);
});

test("endless: the flag is gamemaster mode's only (decision 870)", () => {
  const two = { players: ["A", "B"], bundles: ["base"], dev: true };
  for (const body of [
    { player: "Ana", mode: "solo", endless: true }, { player: "Ana", mode: "solo-endless", endless: true },
    { ...two, mode: "rr-coop", endless: true }, { ...two, mode: "rr-competitive", endless: true }, { ...two, mode: "rr-coop-endless", endless: true },
    { ...two, mode: "timed", endless: true }, { player: "Ana", mode: "gamemaster", endless: "yes" },
  ]) {
    const r = gameAction(emptySave(), data, io(1), "new", { bundles: ["base"], ...body });
    assert.equal(r.status, 409, JSON.stringify(body));
    assert.equal((r.body as { error?: string }).error, "endless_invalid", JSON.stringify(body));
  }
});

test("endless gamemaster: the switch plays; change and undo a question restore skill, points and streaks", () => {
  let save = act(emptySave(), "new", { player: "Ana", mode: "gamemaster", endless: true, bundles: ["base"] });
  assert.equal(row(save).state.settings.endless, true);
  assert.equal(game.view(save, data, io(0))!.endless!.difficulty, 1);
  save = act(save, "pick", { index: 0 });
  const first = row(save).state.current;
  save = act(save, "skip", {});
  save = act(save, "pick", { index: 0 });
  assert.notEqual(row(save).state.current, first);
  const before = structuredClone(row(save).state.endless);
  save = act(save, "answer", { index: correct(save) });
  for (let n = 0; n < 2; n++) save = play(save, true);
  assert.equal(row(save).state.endless!.answered, 3);
  assert.equal(row(save).state.endless!.right_streak, 3);
  const mid = structuredClone(row(save).state.endless);
  save = play(save, false);
  assert.equal(row(save).state.endless!.wrong_streak, 1);
  save = act(save, "undo", {});
  assert.deepEqual(row(save).state.endless, mid);
  assert.equal(row(save).state.phase, "question");
  assert.notDeepEqual(mid, before);
  assert.equal(row(save).result, null);
});

test("a version-6 save with the endless flag loads as the endless mode and resumes", () => {
  const v6 = (mode: string, body: Record<string, unknown>): Record<string, any> => {
    const save = structuredClone(act(emptySave(), "new", { ...body, mode: `${mode}-endless`, bundles: ["base"], dev: true })) as Record<string, any>;
    const flag = (s: Record<string, any> | undefined) => s && Object.assign(s.settings, { mode, endless: true });
    for (const g of save.games) [g.state, ...(g.seats ?? []).map((x: Record<string, any>) => x.state)].forEach(flag);
    return { ...save, version: 6, rules_seen: ["solo", "endless"] };
  };
  for (const [mode, body] of [["solo", { player: "Ana" }], ["rr-coop", { players: ["A", "B"] }], ["rr-competitive", { players: ["A", "B"] }]] as const) {
    let save = parseSave(v6(mode, body));
    assert.equal(save.version, SAVE_VERSION);
    const states = [row(save).state, ...(row(save).seats ?? []).flatMap((x) => (x.state ? [x.state] : []))];
    assert.deepEqual(states.map((s) => [s.settings.mode, s.settings.endless]), states.map(() => [`${mode}-endless`, undefined]), mode);
    for (let n = 0; n < 6; n++) {
      const seat = row(save).seats ? row(save).turn! : undefined;
      save = act(save, "pick", { index: 0, seat });
      const st = row(save).seats?.[seat!]?.state ?? row(save).state;
      save = act(save, "answer", { index: st.answers.indexOf(data.byId.get(st.current!)!.answer), seat });
    }
    assert.equal(row(save).result, null);
    assert.ok(game.view(save, data, io(0))!.session?.seats.every((x) => x.points! > 0) ?? game.view(save, data, io(0))!.endless!.points > 0);
  }
  // the mode `endless` (task 2454) → `solo-endless`; gamemaster keeps its flag
  const old = v6("solo", { player: "Ana" });
  old.games[0].state.settings.mode = "endless";
  assert.equal(parseSave(old).games[0].state.settings.mode, "solo-endless");
  assert.deepEqual(parseSave(old).rules_seen, ["solo", "solo-endless"]);
  const gm = structuredClone(act(emptySave(), "new", { player: "Ana", mode: "gamemaster", endless: true, bundles: ["base"] })) as Record<string, any>;
  assert.deepEqual(parseSave({ ...gm, version: 6 }).games[0].state.settings, gm.games[0].state.settings);
});
