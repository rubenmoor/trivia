# 15a — UI Translation

**Status:** stub

Sub-plan of [15](15-i18n.md). Translates everything on screen that isn't a question: buttons, jokers, the overlay, milestone and consolation lines (UI-14), errors, the credits screen, and the Steam store page. This is small, and the extraction can start now without changing what the family sees.

## Approach
- **No i18n library.** A tiny `t(key, params)` in `app/client/src/lib/i18n.ts` with one catalog per language (`app/client/src/locales/es.ts`, `en.ts`, …) as typed TypeScript objects, so a missing key is a type error (`npm run check`). Plurals via `Intl.PluralRules`, numbers via `Intl.NumberFormat`.
- **Copy with variants** (`copy.ts`: several milestone and consolation lines per level) stays as arrays per language; translations don't have to match the count.
- **Joker names are content, not labels:** playful names, made in English first to fit one shared symbol, then translated per language ("Joker names" below).
- **Keyboard keys follow the names today** (`S` Soplo, `P` Paso, `F`, `T`, `X`). Options: language-dependent keys from the catalog, or neutral keys for all languages (e.g. `Q W E R T` in a row, or `F1`–`F5`). Decide in LUI-4. `A`–`D` stay for the answers everywhere.
- **Fonts:** Baloo 2 and Nunito (VD-3) cover Latin scripts, including Vietnamese with Baloo 2. Chinese (milestone 12, plan 142): own CJK faces, loaded only for CJK code points (`unicode-range` in `theme.css`, so a Latin page never fetches them): Han Rounded SC / TC (OFL, regular + bold) for text, LXGW WenKai for headings, Ma Shan Zheng for big `zh-Hans` captions (decisions 764, 767, 769; WenKai stands in where Ma Shan Zheng lacks Traditional glyphs); `:lang(zh-Hans|zh-Hant)` sets `--font-text`, `--font-display`, `--font-brush`, system CJK fonts last. Subsets made by `app/desktop/subset-fonts.mjs` (catalogs, names, pools, common set), checked by `check:literals`; budget in `app/desktop/media-budget.json`. Cyrillic, Greek, Arabic stay out (no RTL work; ru, pt-BR dropped).
- **Text length:** German and French run 20–35 % longer than Spanish or English. Every screen gets a check with the longest language (pseudo-locale `xx` that pads strings by 40 % and adds accents, for testing).
- **Printable cards** (`/comodines`, JK-11) and the review tool: the cards are translated with the rest; the review tool stays Spanish/English for the author.
- **Translation work:** Claude drafts the catalogs; a native speaker checks each launch language (playtest, not only a read-through).

## Mode names (reviewed, `decision 354`)
Reviewed in the gallery by the developer (`decision 314`, `decision 329`, `decision 354`); no longer proposals. English first (D-74); `es-ES` shares `es`.
- Screens: «¿Cómo se juega?» (`Solo o en grupo` / `Multijugador`), then the mode (single: `12 preguntas hasta la cima`, `Sin fin` | `Modo anfitrión`; multi: `Cooperativo` and `Competitivo` groups), then the age group
- `gamemaster` Gamemaster mode → es «Modo anfitrión», de «Spielleitermodus»
- `solo` Alone or as group → es «Solo o en grupo», de «Allein oder in der Gruppe»
- `rr-coop` en «Taking turns» → es «Por turnos», de «Reihum»
- `rr-competitive` en «Round-robin competitive» → es «Por turnos, todos contra todos», de «Reihum gegeneinander»
- `timed` en «Compete simultaneously» → es «Todos a la vez», de «Gleichzeitig»

## Joker names
Milestone 9 defines the joker names again (pm decision 188, pm plan 136): one symbol per joker, the same in every language, and a name made in English first to fit it. `es`, `es-ES` and `de` are translated from the English names; `es` is an exception to D-59, so the family's game gets them too. Replaces pm decisions 40–44 and 54–58 (D-89, D-91's names).

- Rules: ≤ 13 characters, playful, fitting the symbol; key letter mnemonic per catalog (pm decision 53), en Question screen keeps `A`–`D`, `R`, `M` free
- English candidates (recommended first, key in brackets; pm decisions 190–194):
  - `hint`, bulb (190): Bright Idea (B), Brainwave (W), Lightbulb (L), Aha! (H), Hint (H, today)
  - `skip`, door (191): Way Out (W), Door Slam (S), Back Door (K), Escape Hatch (E), Pass & Purge (P, today)
  - `easier`, stairs (192): Step Down (S), Easy Steps (E), Downstairs (W), Baby Steps (Y), Fairy (F, today; would need a wand)
  - `category`, compass (193): Change Course (C), True North (N), Detour (T), Compass (O), Ms Picky (K, today)
  - `snipe`, crosshair (194): Trick Shot (T, today), Sharpshooter (S), Long Shot (L), Pot Shot (O)
- Symbols: none of the candidates needs a new one
- English answers (2026-10-15): all kept, Hint (H), Pass & Purge (P), Fairy (F), Ms Picky (K), Trick Shot (T); symbols for them (pm decision 209, task 1135): bulb with rays, broom, wand with a star, hand pointing at a card, crosshair with a curved arrow
- Translations (pm task 1097), recommended first, key in brackets; Question screen keeps `A`–`D`, `R`, `V`, `M` free:
  - `es` (pm decision 210): `hint` Soplo (S), Pista (S), Pistita (S); `skip` Paso y fuera (P), Paso y purga (P), Paso (P); `easier` Hada madrina (H), Hada (H), Bájale (F); `category` Doña Exigente (E), Quisquillosa (Q), Cambiazo (T); `snipe` Tiro mágico (T), Carambola (L), Francotirador (X)
    - plain skip «Solo paso»; purge «Paso y fuera: adiós al tema «{name}»»; title «Doña Exigente: ¿qué tema quieren?»
  - `es-ES` (pm decision 211): same as `es`; only «os»/«queréis» leaves (`error.joker_spent.*`, `joker.category.title`)
  - `de` (pm decision 212): `hint` Zaunpfahl (Z), Tipp (I), Geistesblitz (G); `skip` Näxt & weg (N), Und tschüss! (U), Weg damit! (W); `easier` Gute Fee (F), Glücksfee (F), Fee (F); `category` Frau Pingelig (P), Frau Mäkelig (K), Wunschzeit (W); `snipe` Trickschuss (T), Kunstschuss (S), Finte (F)
    - purge «Näxt & weg: tschüss, Thema „{name}“»; title «Frau Pingelig: Welches Thema soll es sein?»
- Answers (D-108; applied by pm task 1098): `es`/`es-ES` as recommended, Soplo (S), Paso y fuera (P), Hada madrina (H), Doña Exigente (E), Tiro mágico (T); `de` Wink (K), Näxt & Weg (N), Glücksfee (G), Wunschzeit (W), Finte (F) (keys, pm decision 247: `W`, `F` taken, so Wink `K`, Glücksfee `G`)
  - `de` leaves: hint note «Wink {n}», purge «Alle Fragen zum Thema „{name}“ entfernen» (since pm task 1342), «kein Wink / „Näxt & Weg“ mehr übrig», «keine Glücksfee mehr übrig»
- Gallery check (pm task 1101, 2026-10-15): joker shots in all four locales at 1920 × 1080 and 1280 × 800, nothing clips
- Developer's review (pm decision 248, 2026-10-16): flags in /gallery; purge button text not explicit enough (flag 15), "Final answer" and "Quit game" without icon (18, 21) → fixed by pm task 1342 (purge: en «Remove all questions of the topic “{name}”», es «Quitar todas las preguntas del tema «{name}»», de «Alle Fragen zum Thema „{name}“ entfernen», no joker-name prefix; icons `seal` on «Final answer», `exit` on «Quit game»); joker icons in Customize, skip dialog, category picker (17, 19, 20) already in since pm task 1099; base bundle name (16) → pm plan 151

## Tasks
- [x] LUI-1 `t()` helper and the `es` catalog; move every string from `copy.ts` and the components into it. No visible change (check with `grep` for Spanish characters left in `app/client/src/game`).
  - Done 2026-10-12 (pm plan 21, D-70): `lib/i18n.ts`, `locales/es.ts`, neutral sound cues, `npm run check:literals -w app/client`. Before/after Playwright run (43 screens incl. every joker, overlay, victory, wrong): pixel-identical, same text, `aria-label`/`title`/`placeholder`.
  - Server errors (pm plan 22, D-57): codes + params on the wire; `lib/errors.ts` renders `error.<code>` from `es.ts` if the key exists, else the English `message`.
- [x] LUI-2 Pseudo-locale for length and missing-string tests.
  - Done 2026-10-12 (pm plan 23): `locales/xx.ts`, dev-only `?lang=xx`. Screen walk (throw-away Playwright, D-6) at 1920 × 1080 and 1280 × 1024: no missed literals; shortcut letters (`*Key`) exempt from `xx` too. Overflow: B-17 (Esc overlay with joker budget), B-18 (corner error over the question).
- [x] LUI-3 `en` catalog with English joker names (draft; pm plan 24). Ships at launch (D-78); `de.ts` follows the same path.
  - Done 2026-10-12 (pm task 104, D-89): Hint, Pass & Purge, Fairy, Ms Picky, Trick Shot. Draft, no native-speaker check (LUI-5). New key `joker.skip.pass` for the plain skip button (`es` «Paso», `en` «Just pass»).
  - Joker name candidates (2026-10-12, pm task 102), recommended first; keys stay `S P F T X` until LUI-4.
  - `hint` «Soplo» (pm decision 40): Psst (classroom whisper), Little Bird («a little bird told me»), Nudge, Tip-off, Whisper.
  - `skip` «Paso» (pm decision 41): Hard Pass (cheeky idiom, keeps `P`), Nope, Next!, Dodge, Bye-Bye.
  - `easier` «Bájale» (pm decision 42): Dial Down (matches the dial animation), Ease Up, Go Easy, Simmer Down, Baby Steps.
  - `category` «Cambiazo» (pm decision 43): Switcheroo (sneaky swap), Topic Hop, Plot Twist, Swap Shop.
  - `snipe` «Francotirador» (pm decision 44): Trick Shot (shooting a wrong answer), Sharpshooter, Long Shot, Pot Shot.
- [x] LUI-4 Joker keys per language or neutral keys (pm decision 53; pm plan 69): keys in the catalog per language, mnemonic; collision rule per catalog (single letter, unique per screen, not `A`–`D` where answers show, no digit).
  - Done 2026-10-12 (pm task 455, D-91): `es`/`es-ES` `S P F T X`, `en` `H P F K T`, `de` `Z N G W F`; replay `R`, flag `M`, new game `N` everywhere.
- [ ] LUI-5 Launch catalogs (D-78): `es` (neutral Latin American, es-419), `es-ES` override (only differing strings: regionalisms, `vosotros`), `en`, `de`; native-speaker playtest each (pm plan 69). `zh-Hans`, `zh-Hant` catalogs exist as `en` copies (task 1177; translated by plan 142); every new catalog key needs a leaf in both zh files too. Not gated (decision 864: No language gate while in development: every UI language with a catalog is pickable): every catalog language is in the picker and the first-start guess; `xx` stays dev-only (`?lang=`). `check:literals` runs `app/desktop/subset-fonts.mjs --check`: a new zh leaf with a CJK character the subset fonts lack fails it (re-subset: `node app/desktop/subset-fonts.mjs`); Latin dashes and symbols (–, †) stay Baloo / Nunito. `ru`, `pt-BR` are out of milestone 12.
  - German joker name candidates (2026-10-12, pm task 453), recommended first, ≤ 13 characters, mnemonic key in brackets:
  - `hint` «Soplo» (pm decision 54): Spickzettel (S), Psst! (P), Zaunpfahl (Z), Eselsbrücke (E).
  - `skip` «Paso» (pm decision 55): Weg damit! (W), Ich passe (I), Tschüss! (U), Nächste! (N); plain option `joker.skip.pass` draft «Nur passen».
  - `easier` «Bájale» (pm decision 56): Gang runter (G), Halblang (H), Kinderspiel (K), Sachte! (S).
  - `category` «Cambiazo» (pm decision 57): Extrawurst (E), Wunschthema (W), Kehrtwende (K), Themenhopser (T).
  - `snipe` «Francotirador» (pm decision 58): Scharfschütze (X), Kunstschuss (K), Blattschuss (X), Meisterschuss (X).
  - Neutral `es` (pm decision 59): «¡Qué berraquera!» → «¡Qué maravilla!» (`copy.consolation.9`); «Pulsa otra vez» → «Presiona otra vez» (`overlay.confirm`, `es-ES` keeps «Pulsa»).
  - Answered (pm task 455, D-91): Zaunpfahl (Z), Näxt (N), Gang runter (G), Wunschzeit (W), Finte (F); neutral `es` both applied.
  - `es-ES` joker names: no decision; «Soplo», «Paso», «Bájale», «Cambiazo», «Francotirador» all read fine in Spain.
  - Translation check (task 2485, plan 235): `check:literals` compares every leaf with `en` (es, es-ES own leaves, de, zh-Hans, zh-Hant) and, for en/de/zh, with `es`; a leaf with letters (without `{param}`s) identical fails unless listed. Two lists in `scripts/check-literals.mjs`: `SAME_OK` permanent (names, key letters, loanwords; one-line reason each) and `TEMPORARY` (key pattern + id of the open task that removes it, `PLACEHOLDER(<task id>)`; first: `rules.*` → task 2464). A temporary exception fails when its task isn't open (`pm show`; skipped without `pm` on `PATH`) or matches no leaf. `node scripts/check-literals.mjs --temporary` lists them per locale with counts, exit 1 if any (for the release check: `trivia-release-check` step `translations`, full and `--demo`, ✗ while any is left, naming each with its task; `--skip translations`). `npm run build` (client, also `TRIVIA_DEMO=1`) runs `node scripts/check-literals.mjs` before `vite build` (task 2487; not the fonts check of `check:literals`).
  - Shipping (2026-10-12, pm task 454): `de.ts` draft (recommended joker names, `es` key letters until LUI-4), `es-ES.ts` override (`vosotros`, «vídeo», «Pulsa»), all four in `CATALOGS`, `xx` dev-only; first-start screen now shows on a fresh save. `check:literals`: keys per screen, `{param}` sets, untranslated leaves. Fonts cover every catalog. Walk `de`/`es-ES` at 1920 × 1080 and 1280 × 800 (full `de` game to victory, jokers, overlay, wrong, customize, report list; fresh save; family save copy → no screen, nothing written): no overflow.
  - Overflow fixes (2026-10-12, pm task 456): B-17 (Esc menu capped at the screen, scrolls, selected row in view; «quedan {n}» one line), B-18 (error line beside the flag/menu buttons). `hyphens: auto` for `de` only (decision 61). Re-walk `es`/`es-ES`/`en`/`de`/`xx` at 1920 × 1080 and 1280 × 800 incl. the language screen: no overflow; `es` pixel-identical except those two spots.
  - `/comodines` per language (2026-10-12, pm task 457): `?lang=es|es-ES|en|de`, language links on screen; names, keys, `joker.<id>.rule` and `cards.*` page text from the app catalogs (`catalogFor` in `lib/i18n.ts`); `@page` Letter (0.5 in) for `es`/`en`, A4 (0.84 in × 0.38 in) for `de`/`es-ES`. Chrome print preview: one page, 12 cards each.
- [ ] LUI-6 Store page texts per language (with PUB-8). S5, not milestone 9 (S4). *Plan: pm plan 88 (`es`, `es-ES`, `en`, `de` in `17a-store-page.md`).*

## Wording and review
The developer's TV check (2026-10-13) found catalogs that read like translations: German plural address, terms that differ from screen to screen, an Esc row that says the wrong thing. Pm plan 100 adds style guides, applies the TV-check fixes and builds a screen gallery the developer reviews per language; flags from the review feed fix passes. Runs before the playtest close-out (pm task 459), so the playtest sees the fixed wording.

- **Style guides** `app/client/src/locales/style/{en,es,es-ES,de}.md` (pm task 799): glossary (modes, jokers, bundles, Esc rows, Steam's own terms), address, buttons and prompts, bad patterns (wrong → right); guidance, not a lint
  - `AGENTS.md` rule: changing UI strings → read the locale's guide first; new bad patterns go into it
  - `de`: never plural, infinitive for prompts and buttons, impersonal elsewhere, «du» only per listed string
  - translation prompts (`authoring/tools/prompts/locale-<l>.md`) get the guide's address and glossary after a pm decision (pm task 801)
- **TV-check fixes** (pm task 800): de «Spielleitermodus»; «Steam achievements» / «logros de Steam» / «Steam-Erfolge»; Esc «Back to main menu» / «Volver al menú principal» / «Zurück zum Hauptmenü» → start screen; «Quit game» / «Salir del juego» / «Spiel beenden» in its own colour; `de` plural sweep; `es` changes only in these strings (D-59)
  - done 2026-10-14: catalogs, `restart()` in `Game.svelte` → Start, `--quit` token in `theme.css`; also `en` `flag.copyFailed` (no «yourselves»), `es-ES` `outlook.none`/`outlook.exhausted` overrides, `de` „…“ quotes and «…» without space
- **Screen gallery** (pm tasks 802, 803): `trivia-gallery` renders every screen and dialog per UI language from a demo save into `work/gallery/`, with the catalog key of each visible text; `trivia-authoring` `/gallery` shows the shots, the developer flags a string with a note (`authoring/data/ui-flags.json`)
  - `trivia-gallery` (task 802): 44 shots per language, 76 after the multiplayer shots (pm task 1462: 31 of them, Join through the timed ends; all four locales at 1920 × 1080 and 1280 × 800, no `failed/`, no unmatched text, nothing clips); `work/gallery/manifest.json`: `{run, commit, locales: {<locale>: {<shot>: {file, items, unmatched}}}}`, an item `{text, box: [x, y, w, h], attr?, keys? | glyph | data, unmatched?}` (`attr`: `aria-label`/`title`/`placeholder`; `glyph`: key caps, answer letters; `data`: content such as questions, names, credits)
  - review sets (pm task 1581): `trivia-gallery --set task-<id> --only <shots>` → `work/gallery/sets/<name>/` and `<name>.json` (manifest shape + `name`, `note`, `shots`), minutes, not a full run; `/gallery?set=<name>` shows only those; a review decision gives that link, never a full run (pm decision 352)
- **Flag → fix loop** (pm task 804): one pm decision per language "Screen gallery reviewed? (<lang>)"; a fix task reads the open flags, fixes the catalogs per the guide, adds new bad patterns to the guide, sets `fixed_on`, re-runs the gallery; re-runnable any time
  - done 2026-10-14 (pm task 1026): 14 flags (en, de; es, es-ES nothing to fix); en «mark» → «flag», de «markieren» → «melden» (`flag.*`), `overlay.goTo` without «…», `flag.body` «Optional: Tell us the issue», de `screen.start.subtitle`, `mods.held`; beyond catalogs → pm tasks 1104 (supply notice names the bundle), 1105 (final-answer wait animation)

## Playtest
One native speaker per launch catalog (`es` the family, `es-ES`, `en`, `de`), arranged by the developer, plays the real game rather than reading the catalog. The answer goes into that language's pm decision "Playtest passed? (<lang>)"; fixes go to pm task 459 (pm decisions 62 `es`, 63 `es-ES`, 64 `en`, 65 `de`).

- **Setup**: `trivia` (or `trivia-desktop`), media synced; browser/OS language set to the tester's language (`navigator.language`, e.g. `de-DE`, `es-ES`, `en-US`); `es` family: their own save, untouched.
- **First start** (fresh save: move `state/game.json` aside, put it back afterwards):
  - language screen opens, the guess preselected
  - pick another language → screen switches; pick back, confirm
  - reload → no language screen again
  - family save (no `language` field) → never sees the screen
- **Full game** in each mode: Gamemaster mode, Alone or as group; customize dialog, difficulty and bundles
- **Every joker** (`hint`, `skip` incl. the plain pass, `easier`, `category`, `snipe`): name, key letter, prompt, effect line
- **Overlay / Esc menu**: every row (language rows gone since D-96; Start's language button instead)
- **Prompts**: keyboard (key letters match the names) and pad (glyphs + text)
- **Endings**: victory, wrong answer, milestone and consolation lines (several levels)
- **Report dialog**: mark a question (`M`), note, list of marked questions, copy
- **`/comodines?lang=<lang>`** (authoring, :8001): print preview, one page, 12 cards; names, keys, rules read right
- **What to note** (screen + text + suggested fix):
  - wrong tone (stiff, rude, not playful)
  - too long (cut off, wrapped badly, overflows)
  - wrong register (`du`/`Sie`, `tú`/`usted`/`vosotros`, regionalisms)
  - unclear rule (joker or mode not understood without help)
  - anything else that reads like a translation

## zh playtest (plan 142, task 2312)
- Gallery checked by the developer for `zh-Hans` and `zh-Hant` (decisions 798, 800): approved.
- Native playtest skipped for both (decisions 799, 801; native review is for later, decision 781): the zh catalogs, style guides (`locales/style/zh-*.md`) and joker names are as drafted; joker names stay revisable by a later volunteer read (catalog, glossary, Steam VDF blocks).
- Steam's floating keyboard with a Chinese name: deferred (decisions 803, 804, decision 125); names go in by IME or the Latin pad picker.
- CJK playtest rows for a later native pass: glyphs everywhere, Latin keys with an IME installed, name entry by IME / on-screen keyboard, `chinese-base` the only base offered in zh.

## Audit 2026-12 (task 2488, plan 235)
Result of the audit that feeds the translation tasks (`task 2489`, `task 2490`). Looked at 2026-12-11 with `check-literals.mjs` (stricter check, `--temporary` listing), a throw-away script over all catalogs (leaf equal to `en` ignoring `SAME_OK`, wrong-language characters and words, plural keys, array lengths, words shared with `en`), `rg` over `app/client/src`, `app/desktop`, `app/server`, `authoring/ui/src/print`. No translating in the audit.

### Catalog leaves per locale (key → current text)
- Count: 607 leaves in `es`, `en`, `de`, `zh-Hans`, `zh-Hant`; `es-ES` 57 own leaves (inherits `es`), none redundant (none equals `es`)
- `rules.*`: 63 leaves English in `es`, `de`, `zh-Hans`, `zh-Hant` (and `es-ES` by inheritance), one line, owned by `task 2464: Rules screens: translate the approved rules text into every UI language` (temporary exception, listed by `check-literals.mjs --temporary`)
- `es` (outside rules): none untranslated; same as `en` only `app.title` «Trivia», `overlay.mods`, `mods.open`, `mods.title` «Mods», `consent.no` «No», `credits.audio` «Audio», `credits.video` «Video», `screen.start.name` «Trivia» (all valid) and shortcut keys
- `es-ES`: none
- `de` (outside rules): none by the check; `screen.timed.suddenDeath` «Sudden Death» (en «Sudden death»; English loanword, common in German sport, kept; `task 2489`: done, nothing to translate)
- `zh-Hans`, `zh-Hant` (outside rules): none; Latin text only where meant (`app.title`, `picker.letters`, file names `mod.json`, `--no-mods`, `trivia-media sync`, key letters); `screen.player.teamNames` has 102 names, `en` 100 (harmless)
- By eye, all catalogs against `en`: no English or Spanish words inside translated leaves, no Spanish characters in `de`, no German in `es`, no kana/hangul in zh, plural keys match (`one`/`other`; zh `other`), array lengths match (except the team names above)
- `SAME_OK` entries checked: `app.title`, `overlay.mods`, `mods.open`/`mods.title`, `consent.no` (es/en «No»), `credits.audio`/`credits.video`, `screen.start.name`/`close`, `standings.team`/`seat.team` (de «Team»), `overlay.soundtrack` (de «Soundtrack»), `credits.version` (de «Version {version}»), `mods.kind.code` (de «Code»), `configure.presets.standard` (de «Standard»), `screen.player.placeholder` (de «Name»), `picker.letters` (zh), `.key`/`Key$`: each the same word in that language; `consent.no` and `screen.start.close` only match in `es`/`en`, nothing to change

- `task 2489`: done 2026-12-11; no key outside `rules.*` was untranslated, no screen text changed (gallery task: no screens to add)

### Text outside the catalogs (file:line → text)
- `app/client/src/game/EffectsDemo.svelte:38` «elegir (se guarda)», `:74` «grabado»: the `/?efectos` dev aid, skipped by the check on purpose (UI-10); not player text, stays
- `app/client/index.html:2` `<html lang="es">`, `:6` `<title>Trivia</title>`: runtime sets `document.title = t("app.title")` and the language; static values only before load, stays
- Error codes without catalog text: shown in the corner as the engine's English fallback message, or the code (`errors.ts`): `already_paused`, `answer_invalid`, `budget_invalid`, `budget_unknown_joker`, `card_invalid`, `claim_first`, `claim_taken`, `flag_invalid`, `joker_unknown`, `language_unknown`, `no_cards`, `no_game`, `no_question`, `not_expired`, `not_found`, `nothing_to_undo`, `not_paused`, `not_shown`, `not_your_claim`, `server_error`, `skip_not_question`, `timed_no_jokers`, `timed_only` (raised in `app/client/src/engine/game.ts`, `choice.ts`, `api.ts`, `app/client/src/lib/api.ts:80,92`, `lib/engine.ts:141`); `task 2490`: done 2026-12-11; `error.*` texts added in es, en, de, zh-Hans, zh-Hant (es-ES inherits, own perfect for `claim_taken`, `not_your_claim`, `not_expired`) for `no_game`, `no_question`, `no_cards`, `skip_not_question`, `nothing_to_undo`, `timed_no_jokers`, `timed_only`, `claim_taken`, `claim_first`, `not_your_claim`, `not_shown`, `not_expired`, `already_paused`, `not_paused`, `server_error` (a stale or racing screen can hit them); stay without text, protocol or internal errors no UI action raises: `answer_invalid`, `budget_invalid`, `budget_unknown_joker`, `card_invalid`, `flag_invalid`, `joker_unknown`, `language_unknown`, `not_found`
- `app/client/src/lib/engine.ts:56`, `http.ts:47`, `data.ts:15`: English failure messages («can't load the game», «server not reachable», «run `qgen export`?») that reach the error line; developer-facing; `task 2490`: stays
- `app/client/src/engine/save.ts` (`throw new Error("save must be a JSON object")` and similar, lines 37–204): English messages of a bad save or flag; shown only through `flag_invalid` / `bad_save`; `task 2490`: stays
- `app/desktop/main.mjs:217` and `:253` `showErrorBox("¡Trivia!", …)`: Spanish-punctuated name plus English argument errors (`:141`–`:153`) and stack; `:575` message box title «¡Trivia!» (`--check-mod` and similar output on Windows); `:62` `windowTitle()` «¡Trivia!» / «¡Trivia! Demo» (window and Steam overlay title); `:716`–`:720` «client not built: run …» (developer message); the window title is the same in every language; `task 2490`: stays (shell dialogs are developer/error output, name is a brand)
- `app/desktop/achievements/*.svg`: only numerals (`100`, `1K`) as text; achievement names and descriptions live in Steamworks, not in the repo
- `/comodines` (`authoring/ui/src/print/JokerCards.svelte`): every text from the catalog of `?lang=` (`cards.*`, `joker.*`); only `<b>100 %</b>` (line 51) is literal; no gap
- `aria-*`, `title`, `alt`, `placeholder` in `app/client/src/game/**/*.svelte`: only `aria-hidden`, `aria-checked`, `aria-pressed`, `role`, `aria-labelledby` ids, empty `alt=""`, `Hearts.svelte:23` `aria-label="{lives}/{LIVES}"` (numbers), `Start.svelte:78` `title={name}` (player names), `Mods.svelte:228` built from catalog keys; `label` of `GameSettings.svelte:128` and `Choice.svelte:333` comes from the caller; no literal text
- `PLACEHOLDER(<task id>)` texts: none on screen or in a catalog; in code only `Hearts.svelte:2` and `theme.css:359` (task 1453, look and pulses), `app/desktop/main.mjs:320` (task 1479), `:661`, `electron-builder.yml:13`, `lag-probe.html:2` (task 1486): code comments, no player text; `check-literals.mjs` `TEMPORARY` (task 2464)

### Cheap checks the literals check could add (follow-ups, not built here)
- Dynamic attributes: `aria-label={…}` / `title={…}` / `placeholder={…}` with a template or string literal (today only quoted attribute values are seen)
- `throw new Error("…")` / `new GameError(code, …)` codes against `error.*` keys in `en.ts` (the list above)
- `app/desktop/*.mjs`: `showErrorBox` / `showMessageBox` / `title:` literals
