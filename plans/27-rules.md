# 27 — Rules screens

**Status:** approved (decision 876, task 2463); text revised after decisions 868 and 869 (joker icons, gamemaster setup help), translated in every UI language (task 2464)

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
- English text: `rulesEn` in `locales/en.ts` (`en.rules`): `title`, `open`, `gotIt`, then per mode `solo`, `endless`, `gamemaster`, `rrCoop`, `rrCompetitive`, `timed` with `goal`, `play`, `end`, `jokers`; gamemaster adds `levels`, `difficulty`, `media`, `jokers`, `answers` (session setup help, decision 869); joker rows show the joker icon.
- Translated in `es`, `de`, `zh-Hans`, `zh-Hant`; `es-ES` overrides only the «vosotros», «pulsa», «vídeo» and perfect leaves (task 2464). No English copies left; `scripts/check-literals.mjs` has no `rules` exception.
- Mode names in the title come from `mode.*`; the gamemaster is «anfitrión» / «Spielleitung» / «主持人» as in the guides; de has no plural address.
- Mode names on the screen reuse `mode.*`.

## Endless (task 2470)
- Its own mode `solo-endless` (decision 870, decision 868: Rules screens: approve the English text and layout?), tile «Endless» on the Mode screen's single-player step, its own rules screen: `rules.endless` (`goal`, `climb`, `points`, `end`, `jokers`), title `rules.name.endless`, jokers card like Standard's.
- Gamemaster mode has Endless as a switch on its Choice screen, not mentioned on that mode's rules screen.
- Rules for `rr-coop-endless` and `rr-competitive-endless`: `rules.endlessCoop`, `rules.endlessCompetitive` (with `jokers`), shown by `Rules.svelte` once the goal «Endless» is picked (title: mode name + «(Endless)»), as the other modes: once per mode (`rules_seen`), then from the Rules button and the Esc menu.
- `timed-endless`: `rules.endlessTimed` (`claim`, `points`, `time`, `unclaimed`, `chill`, `climb`, `count`, `hearts`, `out`, `end`; no jokers card), title mode name + «(Endless)»; rules from decisions 871 to 875 (plans/13-game-modes.md).
- Reachable from: Rules button (Player), and a «Rules» row in the Esc menu (`game/Overlay.svelte`).

## Open
- Multiplayer modes are not built yet (`BUILT_MODES`); their rules show once they are.
- Gamemaster mode: the rules go to everybody on the first start; a separate gamemaster-only view is not done.

## Endless as a goal (task 2482)
- Screens and English text of the endless modes approved by the developer: decision 878, then the changed «How do you play?» screen (co-operative/competitive as captions, vertical separator) by decision 879. Translation: task 2464.

## Review set (task 2462)
- Gallery shots `rules-solo`, `rules-gamemaster`, `rules-rr-coop`, `rules-rr-coop-endless`, `rules-rr-competitive`, `rules-rr-competitive-endless`, `rules-timed`, `rules-timed-endless` (step `rules` in `authoring/tools/gallery.py`); set `task-2462`, English only: `/gallery?set=task-2462`.
- Gallery saves have every mode's rules seen (other shots walk past the screen); save `rules` has none.
- Browser check passed (keyboard, pad, mouse): first start shows rules and «Got it» goes on, second start skips, reopen from Player, Join and the Esc menu.

## Translation review set (task 2464)
- Gallery set `task-2464` (the same eight shots, all six UI languages): `/gallery?set=task-2464`; no overflow or cut text seen.
