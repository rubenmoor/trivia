import { test } from "node:test";
import assert from "node:assert/strict";
import { byRank, resetStandings, swapMemory } from "./standings.ts";


test("orders by rank, ties by seat", () => {
  resetStandings();
  assert.deepEqual(byRank([2, 1, 2, 4]), [1, 0, 2, 3]);
});

test("remembers the last ranks once", () => {
  resetStandings();
  assert.equal(swapMemory([1, 1]), null);
  assert.deepEqual(swapMemory([2, 1]), [1, 1]);
  assert.equal(swapMemory([2, 1, 3]), null);
});
