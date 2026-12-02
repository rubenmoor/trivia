import { test } from "node:test";
import assert from "node:assert/strict";
import { UI_LANGS } from "./i18n.ts";

test("every catalog language is pickable, no gate (decision 864)", () => {
  assert.deepEqual(UI_LANGS, ["es", "es-ES", "en", "de", "zh-Hans", "zh-Hant"]);
});
