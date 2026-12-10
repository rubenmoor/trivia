import { test } from "node:test";
import assert from "node:assert/strict";
import { byRank, resetStandings, swapMemory } from "./standings.ts";


test("orders by rank, ties by seat", () => {
  resetStandings();
  assert.deepEqual(byRank([2, 1, 2, 4]), [1, 0, 2, 3]);
});

test("remembers the last ranks and points once", () => {
  resetStandings();
  const s = (ranks: number[], points = ranks.map(() => 0)) => ({ ranks, points });
  assert.equal(swapMemory(s([1, 1])), null);
  assert.deepEqual(swapMemory(s([2, 1], [3, 5])), s([1, 1]));
  assert.deepEqual(swapMemory(s([2, 1], [4, 5])), s([2, 1], [3, 5]));
  assert.equal(swapMemory(s([2, 1, 3])), null);
});
