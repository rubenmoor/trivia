# 27 — Rules screens

**Status:** built (task 2460); text and layout revised after decision 868 (task 2463), English only, awaiting the developer's second review; translation follows after approval

Every game mode has one full rules screen, the same layout for all. The text says only what is particular to the mode; the basics (pick one of four answers) are taken as known.

## Screen
- `game/screens/Rules.svelte`, screen name `Rules` (mods can replace it): title = mode name + «Rules» (solo: «Standard game mode: Rules», decision 868), one bullet card per mode (lead line + bullets) and, on solo/rr-coop/rr-competitive, a «Jokers» card with every joker's rule and count (`rules.jokersTitle`, `joker.*.rule`), «Back» and «Got it» (primary, Enter/A).
- Numbers come from the engine, never typed into strings: levels `LEVELS`, cards `PER_LEVEL`, jokers `STANDARD_JOKERS` with the joker names from `joker.*.name`, lives `LIVES`, seconds `QUESTION_MS`, `CLAIM_MS` and the hint time of `paceMs("hectic")` (`engine/choice.ts`, `engine/selection.ts`).
- Facts were taken from the code (`engine/game.ts`), not from older plan text.

## Flow
- First start of a mode: after the Mode screen, before Player (single player) or Join (multiplayer); «Got it» marks the mode as seen and goes on; Back returns to the Mode screen.
- Again later: a «Rules» button (no key chip) on Player and Join opens it; «Got it» or Back returns to that screen.
- Seen modes: `rules_seen` in the save (optional list of modes, no version bump); `fetchRulesSeen` / `markRulesSeen` in `lib/api.ts`.
- Wiring in `game/Game.svelte` (`modePicked`, `rulesDone`, `openRules`).

## Strings
- English text: `rulesEn` in `locales/en.ts` (`en.rules`): `title`, `open`, `gotIt`, then per mode `solo`, `gamemaster`, `rrCoop`, `rrCompetitive`, `timed` with `goal`, `play`, `end`, `jokers`.
- The other catalogs (es, de, zh-Hans, zh-Hant; es-ES inherits) hold the same English object (`rulesEn`, endless block included) until the text is approved; `scripts/check-literals.mjs` lets `rules.*` equal es for now.
- Mode names on the screen reuse `mode.*`.

## Endless (task 2459)
- Switch of solo, co-op and competitive (decision 867: Endless: a switch on solo and the multiplayer kinds, skill ladder 1..15, career points); never timed or Gamemaster.
- One extra block «With the Endless switch» under the four blocks of those modes, always shown: the switch is set after the Rules button's screens, so the text can't depend on it. `rules.endless.{solo,coop,competitive}`, ≤ 12 words per bullet.
- Solo: no levels or win; right answers raise the difficulty, faster in a streak, wrong ones lower it; points as the career (right = difficulty², wrong = −1); ends when quitting from the Esc menu, then points shown.
- Co-operative: the same with one team difficulty and one team score; nobody is out.
- Competitive: own difficulty (faster in a streak) and points per player; questions use the average difficulty; rank by points, ties share a rank; nobody drops out.
- Reachable from: Rules button (Player, Join) and a «Rules» row in the Esc menu (`game/Overlay.svelte`, any mode, over the menu like Credits).

## Open
- Endless: decision 868 wants its own mode with its own rules screen, not a switch (solo, co-op, competitive); the «With the Endless switch» block is off the screen, its text kept in `rules.endless` for that screen; the mode itself is a follow-up task
- Multiplayer modes are not built yet (`BUILT_MODES`); their rules show once they are.
- Gamemaster mode: the rules go to everybody on the first start; a separate gamemaster-only view is not done.

## Review set (task 2462)
- Gallery shots `rules-solo`, `rules-gamemaster`, `rules-rr-coop`, `rules-rr-competitive`, `rules-timed` (step `rules` in `authoring/tools/gallery.py`); set `task-2462`, English only: `/gallery?set=task-2462`.
- Gallery saves have every mode's rules seen (other shots walk past the screen); save `rules` has none.
- Browser check passed (keyboard, pad, mouse): first start shows rules and «Got it» goes on, second start skips, reopen from Player, Join and the Esc menu.
