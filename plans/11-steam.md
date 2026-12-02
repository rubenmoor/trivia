# 11 — Steam Release (Master Plan)

**Status:** agreed

Turns «¡Trivia!» from a private living-room game (D-2) into a game anyone can buy and install from Steam (D-34). This file is only the map: the goal, the guiding principles, the tracks, their order and the questions that block them. Each track has its own sub-plan, which owns the details and the tasks.

*2026-10-07: the groundwork that can be done now and isn't Steam-specific (the TypeScript engine, mouse support, the joker budget, UI string extraction, region tags, the media license audit) has moved to [`project.md`](project.md) as milestones M7–M10. This plan keeps only what a public release needs on top of that.*

## Goal
A family can install the game from Steam on Windows, Linux or the Steam Deck. They can play it offline in a language they speak, without a gamemaster who knows the code, with a mouse, keyboard or controller, and with enough questions for many evenings. The current game (`trivia`, Python server + browser) keeps working until the Steam build replaces it; there is no separate family version (D-59).

## Principles
1. **The current game keeps working until the Steam build replaces it.** A change lands in it only when it doesn't make game night worse. Changes that don't change how the game plays (the TypeScript port, mouse support, string extraction) can land right away.
2. **One codebase, several modes.** The current way of playing stays as a mode (the gamemaster mode, [13](13-game-modes.md)). The other modes (D-74) are added next to it and don't replace it.
3. **Offline, no accounts, no telemetry.** Steam distributes the game and syncs saves. The game itself never phones home (AGENTS.md).
4. **Authoring stays in Python.** `qgen.py`, `media.py`, the review tool and the stats pages are authoring tools and don't ship. Only the game moves to TypeScript ([12](12-client-engine.md)).
5. **Minimal dependencies.** Shipping adds a desktop shell and a Steamworks binding ([18](18-steam-integration.md)). Every other dependency needs a decision.

## Tracks

| # | Sub-plan | What it covers | Changes the current game? | Groundwork in `project.md` | Steam part starts |
|---|----------|----------------|---------------------------|----------------------------|-------------------|
| 12 | [Client engine](12-client-engine.md) | Move the game referee from Python (`app/server/game.py`, `app/server/selection.py`) to TypeScript; storage adapters; pool export (done 2026-10-12: `app/client/src/engine/`, D-90) | No (same rules, same saves) | all of it (M7) | — |
| 13 | [Game modes](13-game-modes.md) | Five modes (D-74): gamemaster, «Solo o en grupo», round-robin co-op, round-robin competitive, competitive timed | Only if the family opts in | joker budget MD-1..MD-4 (M8) | S2 (OQ-30, OQ-36 answered) |
| 14 | [Input](14-input.md) | Every button clickable, controller support, couch co-op input | No | mouse IN-1 (M8) | S3 (controller); one gamepad per player, keyboard and mouse one player, no phones (D-77, D-80): multiplayer controls: `milestone 16: Local multiplayer: game modes and controls` |
| 15 | [Internationalization](15-i18n.md) | Locale model; sub-plans [15a UI](15a-ui-translation.md), [15b questions](15b-question-translation.md), [15c regional](15c-regional-questions.md) | No | LUI-1..LUI-3, RG-1, RG-2 (M9) | launch languages es, en, de (D-78) |
| 16 | [Content target](16-content-target.md) | How many questions a release needs, how that is measured, the quality bar | No (more questions help the family too) | — | target set (D-75) |
| 17 | [Publishing](17-publishing.md) | Media and code licenses, credits, AI disclosure, store page, Steamworks account, rating | Credits screen only | audit PUB-1..PUB-3 (M10) | licence D-102, price + account D-98, Freesound out D-103; S5 (store) |
| 18 | [Steam integration](18-steam-integration.md) | Desktop shell, Steamworks (overlay, Cloud, achievements), builds, depots, Steam Deck | No | — | after M7; Electron (D-63) |

```mermaid
flowchart LR
  P12[12 Client engine] --> P18[18 Steam integration]
  P13[13 Game modes] --> P14c[14 Couch co-op input]
  P14[14 Mouse + controller] --> P18
  P15a[15a UI translation] --> P15b[15b Question translation]
  P15c[15c Regional] --> P16[16 Content target]
  P15b --> P16
  P16 --> REL((Release))
  P17[17 Publishing] --> REL
  P18 --> REL
  P13 --> REL
```

## Phases

| Phase | Content | Tasks (start with) | Exit |
|-------|---------|--------------------|------|
| **S1 — Groundwork** | Moved to [`project.md`](project.md): M7 (TS engine), M8 (mouse, joker budget), M9 (UI strings, region tags), M10 (license audit) | — | M7–M10 done |
| **S2 — Product definition** | The questions below, answered; the five game modes and the launch languages defined. | MD-5..MD-7, I18N-1, CT-1, PUB-4 | OQ-29..OQ-37 and OQ-45 (Freesound) resolved in `decisions.md`: done 2026-10-14 (D-63, D-74, D-75, D-77, D-78, D-80, D-98, D-102, D-103) |
| **S3 — Playable desktop build** | Electron shell (D-63), file saves, controller support, Deck layout, credits screen | SW-1..SW-5, IN-2..IN-5, PUB-5 | A local build runs on Windows, Linux and the Deck with a controller only |
| **S4 — Content for release** | Translated UI and questions, regional packs, reaching the content target | QT-*, RG-3..RG-5, LUI-4..LUI-6, CT-* | Every launch language (es, en, de) has 5000 approved with D-53's mix (D-75); CT-2 verifies (`qgen report --simulate`, games per player for information) |
| **S5 — Steam** | Steamworks app, Cloud, depots, beta branch, store page, disclosures; paid $9.99 one-time, packs as free DLC, account held by the developer as a person (D-98); `LICENSE` (MIT) + `LICENSE-content.md` (D-102); Freesound picks replaced from Commons (D-103); achievements only outside gamemaster mode and customized games (`settings.mode`, `settings.customized`; D-74) | SW-6..SW-14, PUB-6..PUB-11 | Beta branch installed from Steam on a second machine and played by the family |
| **S6 — Release** | Coming-soon page, wishlists, release, patches | ST-3..ST-5 | Released; content updates go out as patches |
| **Later** | More regions and languages | — | — |

S2 is decisions and can start now, alongside M7–M10. S3 needs M7 (the shell loads the client without Python). S3 ends with a developer platform test (Windows, Linux, Deck; controller only; offline): pm plan 48.

## Open questions (blocking)
Logged in [`open-questions.md`](open-questions.md) (frozen 2026-10-12; questions still open there are raised as `pm` decisions by their plans):

| ID | Question | Blocks |
|----|----------|--------|
| OQ-29 | ~~Desktop shell~~ answered: Electron (D-63) | 18 |
| OQ-30 | ~~Game modes~~ answered: five modes, no presets, no checkpoint, no skip outside gamemaster mode (D-74) | 13 |
| OQ-31 | ~~Launch languages~~ answered: es, en, de (zh-Hans, zh-Hant later); `base` in es-419 + es-ES variant, `colombia` stays Colombian (D-78) | 15, 16 |
| OQ-32 | ~~Content target~~ answered: 5000 approved per launch language, D-53's mix; no games number (D-75) | 16 |
| OQ-33 | ~~Price model; account~~ answered: paid $9.99, regional pricing, packs as free DLC; account: a person, advisor check first (D-98) | 17 |
| OQ-34 | ~~Store name~~ answered, final: «Living Room Trivia» / «Trivia en Familia» / de «Wohnzimmer-Quiz»; PUB-7 passed 2026-10-15 (D-50, decisions 78, 176) | 17 |
| OQ-35 | ~~Code and content license~~ answered: code MIT, questions all rights reserved; whole repo stays public (D-102) | 17 |
| OQ-36 | ~~Audience~~ answered: four age groups on one shared scale (D-38) | 13, 16 |
| OQ-37 | ~~Competitive and couch co-op~~ answered: round-robin co-op, round-robin competitive, competitive (timed); per-player gamepads + shared keyboard, no phones (D-77; timed revised D-80) | 13, 14 |
| OQ-45 (Freesound) | ~~Freesound API for a commercial release~~ answered: drop Freesound from the audio order, its 2 picks dropped (D-103, pm decision 184) | 23, 17 |

## Risks
- **Content volume and factual errors** are the most likely reason for bad reviews. A wrong answer in a public product costs more than at home. See 16 (quality bar) and 13 (a "report this question" action instead of the gamemaster's «Saltar y quemar para todos»).
- **Media licensing:** ~290 Commons files under nine license types. ShareAlike, PD-US-only and GFDL need care in a worldwide commercial release (17). Freesound: its 2 picks dropped, audio Commons only (D-103, pm decision 184).
- **Question media loudness (task 2058):** audio and video sound levelled to -18 LUFS (the music loops measure -18.0 ±0.1), true peak -1.5 dBTP, two-pass `loudnorm` after the excerpt cut (`app/desktop/loudness.mjs`, in the encode cache hash); silent files left as is.
- **Install size:** content 5573 MB after the 30 s video cut and 8 Mbit/s ceiling (2026-11-17, `stage-media.mjs`, task 2162; largest video 30.9 MB; `video` line 34 MB since 2026-11-21, decision 805); ~3.4 GB installed (2026-11-15, content 2942 MB; 2026-10-14: ~1.1 GB, media re-encoded for shipping, SW-9, D-104); ≈ 7.3 GB with 1000 media-first questions at 1080p (`authoring/reports/media-first-feasibility.md`), store estimate 8 GB (decision 651); grows with the pool, no size line for content or packs (decision 653); per-file lines in `app/desktop/media-budget.json` (`stage-media.mjs --check`, release check step `media-budget`).
- **Engine port regressions:** the referee has subtle supply and matching rules. 12 builds fixtures from the Python engine before the port.
- **Scope creep:** the three multiplayer modes (D-77, D-80) are `milestone 16: Local multiplayer: game modes and controls`; each ships when its mode is built. The release doesn't wait for them.

## Release checklist (ST-4)
Every public build — the launch and every later patch — passes one checklist before its build goes from `beta` to `default`: the automated `trivia-release-check` (plan 18 "Builds and depots", SW-6) plus the manual rows below, which the developer runs on the Steam-installed `beta` build. Each release candidate gets one pm decision with the result (template below); parts 4 (launch, task 269) and 6 (patches, task 270) create it, nothing else does.

### How to run
- Bump `version` in `app/desktop/package.json` if needed, commit, `git tag v<x>` (the check never tags).
- `trivia-steam upload --branch beta`: runs `trivia-release-check` (tag gate, per-commit checks, licences, release bar, `nix build .#app`, desktop builds, `report`, credits both ways, smoke game, `multiplayer`, `mods`), then stages and uploads; prints the BuildID.
- `report` step: the build's `reportUrl` (`package.json` in `linux-unpacked`'s `app.asar`) non-empty and `GET <url>/health` → `{"ok": true, "api": 1}` within 10 s; catches an empty URL (copy only) or a dead endpoint. Request from the dev shell, not the game. `--skip report` until the server is set up (plan 103 task 4); named in the build Desc.
- `smoke` step (plan 145): `smoke.mjs --lang <locale> --bundle <base id> <linux-unpacked>` once per shipped (locale, base bundle) pair, `release_check.py` `smoke_pairs()` from `app/data/bundles.json` (every `kind: base` bundle × its languages with a non-empty pool: es/es-ES/en/de with `base`, en and each zh locale with `chinese-base` once their pools exist). Each run: the language picked on its first-start screen, the base bundle's tile on Bundles (a second base bundle turns the first off, decision 752), the game plays that locale (else ✗ naming the supply bar), levels with an image, audio and video question from that bundle's pool (a type without one: skipped with a note), every question on screen from that pool or an add-on pack's, no memory-only notice, resume; zh: a CJK face of `theme.css` loaded; en: a stored choice with both base bundles resolves to the first; then the Gamemaster game and the run without packs. Defaults without flags: es, the locale's first base bundle.
- `mods` step (plan 104, task 942): `node authoring/steam/smoke.mjs --mods <linux-unpacked>`: the build's `modding/template-bundle` and `modding/examples/{theme,rules-tweak}` as local mods in the temp `HOME`'s `<userData>/mods/` (notice accepted in `mods.json`): all `loaded`, the theme's colour applied, the player bundle offered (player-made) and on for levels 1–3, the rules tweak's 4th Soplo, no `mods-start.json` after 20 s; then `examples/conversion` on top: its page, not ours; then `--no-mods`: our start screen, `mods.list()` safe start `flag`. Always, also on content-only patches.
- `multiplayer` step (plan 167, decision 299: Local multiplayer stays in the release check): `node authoring/steam/smoke.mjs --multiplayer <linux-unpacked>`, dev Steam user (dev mode reaches unbuilt modes, decision 293), fake pads (`authoring/tools/fake_pads.js`), trusted CDP keys and clicks: 9 sessions, `rr-coop`, `rr-competitive`, `timed` × 3 pads, 3 keyboard seats (round-robin shared, timed claim keys), 4 pads + keyboard and mouse; each Mode → Join → Choice (age) → Bundles → an end (rr-coop team win and loss; rr-competitive a seat out, first to 12, last standing; timed claim timeout, round-end life loss, last standing, round-12 sudden-death win); the session's middle played by the engine on the save, start and end on screen; a press from a seat that may not act changes neither save nor screen; the timed pads, keyboard-only rr-coop, keyboard-only timed and timed 4 pads + keyboard and mouse sessions quit and restart: resume, pad seats get the lost-seat dialog and A on each pad takes its seat (decision 289), keyboard seats never ask for a pad (decision 321); after each: one `games[]` row with its seats (decision 277), the mode's win achievement derived for a win (decision 285). Always, also on content-only patches. ~10 min.
- Demo smoke (plan 177, task 1559): `smoke.mjs --demo [--multiplayer] [--trace <file>]` on `release/demo/linux-unpacked/living-room-trivia-demo`: solo and Gamemaster games (the Gamemaster game also in the full smoke), `--multiplayer` only the `BUILT_MODES` sessions; checks: Start's demo line, the language's base bundle tiles (decision 865: `base`, `chinese-base`; zh only `chinese-base`), no `PLACEHOLDER` in visible text, every question in a demo pool (`app/data/demo/`, `demo/bundles/<id>/`); release check: also `--lang zh-Hans`, `--lang zh-Hant` with `--bundle chinese-base`; the demo list has no audio question, so the solo run plays image and video. `--trace`: per scene the offered and shown ids and answer orders (stable JSON, two runs must be equal).
- Demo `matrix` step (plan 179, decision 347), after `determinism` in `trivia-release-check --demo`: `smoke.mjs --demo --matrix [--lang L --bundle B] --trace trace-matrix[-<zh locale>]-{a,b}.json`, two runs side by side per language (es, zh-Hans, zh-Hant), traces compared; per single-player `BUILT_MODES` mode × age group (the build's `age-groups.json`), fresh `HOME` each, on screen from Choice: a win at the last level (first card; Soplo, Bájale, Paso, Francotirador, Cambiazo at levels 2–10 where playable, an unplayable one traced) and a loss (last card, wrong at level 3, 5, 7, 9 by group); ✗: a refused start (`supply_short`, `no_questions`), a game short of its end, a question outside the demo pools, or the first trace difference. Multiplayer modes not covered yet (the run fails once one is built). ~40 min (the reveal waits).
- Manual rows need the `beta` build, so at upload time answer the prompt with a note (e.g. `later`: counts as skipped, named in the build Desc).
- Then the developer runs the rows below on `beta` and answers the candidate decision; `trivia-release-check --manual FILE` (one `<row>: <answer>` per line; `y…` passes, `n…` fails, anything else = note, counts as skipped) records the answers in the report.
- Report: `work/steam/v<x>/release-check.md` (header: version, pool hash, previous tag, kind, save version change; every skip).

### Manual rows
On the `beta` branch, installed through Steam. Scope: always, full (full release only), save (only when `SAVE_VERSION` changed since the previous tag), locale (only when a zh pool is new since the previous tag: `app/data/pool.zh-*.json` or `bundles/<id>/pool.zh-*.json` absent in the previous tag's tree, read with `git ls-tree`).

| row | scope | steps |
|---|---|---|
| `offline` | always | Steam running in offline mode (Steam → Go Offline while online, then network off), start the installed game from Steam. Full release: a full game to level 12 or a won checkpoint; quit and restart: the save is there (valid Steam user offline); flag a question and send: fails cleanly (no hang, failed state), the copy fallback copies the report text. Content-only patch: a game to level 3 that hits new questions. No "Steam off" row: saves and flags need a valid Steam user (decision 111) |
| `report` | full | Candidate on `beta` under Steam, online: flag a question with a note, «Enviar» → «Enviada»; then `qgen flag --pull` → that question is `needs_work` with the note, report acknowledged; a second `qgen flag --pull` pulls nothing |
| `telemetry` | full | Beta under Steam, online: «Sí, enviar datos» on the first-start question (or Esc menu «Datos anónimos: activados»), one game, quit → `qgen telemetry --pull` folds ≥ 1 session, `qgen report --played` lists this version in its session stats; Esc menu off, one game, quit, start again → stderr `trivia: telemetry off` at start, no `trivia: telemetry →` line in either run; the next pull folds 0 sessions (milestone 14) |
| `workshop` | full | Beta under Steam with the example theme subscribed from the Workshop: the mods screen lists it as Workshop, loaded, the colours change; Steam launch options `--no-mods`: plain game, the mods screen says why; remove the option |
| `mods-restart` | full | Beta under Steam, Linux and Windows: Mods screen, turn a mod on (or off), «Restart to apply»: the game comes back with the new state (`loaded`/`off`); Steam still shows the game running and its rich presence (friends list / own profile) after a level starts; Windows: Shift+Tab opens the Steam overlay; Linux has no overlay (decision 70: Steam overlay in the Electron shell) |
| `windows` | full | Clean Windows machine (no dev tools), install from Steam `beta`, start: no warning, game fullscreen, a few questions with a pad |
| `deck` | full | Best effort (decision 125): `no Deck (decision 125)` passes until the developer has a Deck; then plan 90's (SW-12) Deck checklist on the real Deck: `plans/18-steam-integration.md` "Steam Deck Verified" (until plan 90 writes it there: pm plan 90) |
| `cloud` | full | Short A→B run of plan 87's table (`plans/18-steam-integration.md` "Steam Cloud test", first row): play on A, quit, B shows the same players and seen counts |
| `sound` | full | Music, effects, an audio and a video question play |
| `red-frame` | full | Timed competitive: the red frame pulses in the last 3 s |
| `multiplayer-pads` | full | Beta under Steam with real pads (Steam Input on): one session per mode (`rr-coop`, `rr-competitive`, `timed`) with every pad present, through Join to the first turn change or claim; every pad joins (note how many), each acts only for its seat (decision 299) |
| `beta-save` | save | Save version changed: testers stay on `beta` until this build is on `default` (an older build can't read the new save) |
| `locale` | locale | Steam client language set to the new zh locale (Steam → Settings → Interface), start `beta` from Steam: first start guesses the zh locale, only `chinese-base` offered, a game to level 3, text without tofu or overflow, the Steam store/library page shows the language; then English: both base tiles, picking one deselects the other (decision 752: One base bundle per session: at most one, not exactly one) |
| `signoff` | always | Launch and full release: the family plays the candidate from `beta`; content-only patch: the developer's OK |

### Patch variant
- Kind, set by the check: `content-only` when, since the newest earlier `v*` tag, `git diff --name-only` touches nothing that ships except `app/data/` (shipped = `app/`, `flake.nix`, `flake.lock`, root `package*.json`); else `full`. No earlier tag = full.
- Why: a content-only patch changes no code, so platform behaviour (Windows/Deck start, Cloud, sound, red frame) can't change; what it can break (questions, media, licences, credits, pool loading) stays covered by every automated step plus `offline` and `signoff`.
- `report` is full-only: a content-only patch ships no client or shell code, and the server is deployed apart from game builds (`trivia-report-server deploy`, plan 103), so a game patch can't break the round trip; server changes get their own test report (plan 103).
- `telemetry` full only, same reason: recording, consent and send are client and shell code, the server deploys apart; no automated step: the `report` step's `/health` covers the only shared dependency, the base URL.
- `mods` always: data changes can break the merged `bundles.json` (decision 128); `workshop` full only: Workshop discovery is shell code.
- `mods-restart` full only: the relaunch is shell code (decision 154).
- `locale` asked on any kind (a go-live patch is content-only) but only when a zh pool is new; a later patch that only grows the pool doesn't ask it.
- Full-only rows are answered "skipped: content-only since <tag>" automatically and listed in the report.

### Decision per release candidate
- Subject: `Release candidate v<x> passed?`
- Body: tag `v<x>`, BuildID, report path `work/steam/v<x>/release-check.md`, kind, then the rows table to fill:

  | row | result ✓/✗/n/a | note (✗: how to reproduce) |
  |---|---|---|
  | offline | | |
  | report | | |
  | telemetry | | |
  | workshop | | |
  | mods-restart | | |
  | locale (only when a zh pool is new) | | |
  | … every row the report lists, auto-skipped ones pre-filled | | |

- Options: `passed` (recommended), `passed with minor issues (list)`, `failed (rows)`.
- `locale` ✗ → plan 142 (`plan 142: UI in Chinese`) for UI and fonts, plan 140 (`plan 140: Translation into Chinese`) for content.
- Worker on the answer:
  - `passed`: `trivia-release-check --manual FILE` with the answers so the report holds them; the build may go to `default` (by hand, Steamworks).
  - `passed with minor issues`: as passed; each issue a bullet in `plans/backlog.md`.
  - `failed`: one task per failing row in the owning plan; after the fixes a new tag and a new candidate decision:
    - Deck → plan 90/18; Cloud → plan 87/18; sound, red frame → the plan of the code involved
    - `offline` save/start → plan 87/85
    - `offline` send/fallback, `report` client side (no «Enviada», wrong fields, no fallback) → plan 93
    - `report` server side (server error on send, 401 on a real ticket, pull/ack wrong) → plan 103
    - `report` step ✗ → the developer's setup (plan 103 task 4) or plan 93 (URL place)
    - `telemetry` ✗ (milestone 14): server (404/500 on `/telemetry`, pull/ack, retention) → plan 105; nothing recorded, wrong fields → plan 106; no request, a request when opted out, close delayed > 4 s, a visible error → plan 107; consent screen, Esc row, texts → plan 108; pull or report wrong → plan 109; closed plan: a new task in it anyway; several hit: a new plan in milestone 14
    - `mods` step or `workshop` row ✗ → the milestone 15 plan of the code involved: overlay plan 112, Workshop plan 114, bundles plan 115, add-ons plan 117, mods screen plan 118, examples plan 121; once closed, a new plan in milestone 15
    - `mods-restart` ✗ → plan 118 (Mods screen and safe start) while open, else a new task in milestone 15
    - once those plans are closed: a new task in the plan of the code involved
- Review request for Deck Verified: plan 90 (task 687) decides whether it moves here.

## Coming soon page (ST-3)
The Steam store page goes public as "Coming soon" well before the release, so it collects wishlists and follows. The developer does every Steamworks step; this section holds Valve's rules (read 2026-10-13) and the checklist. The live date sets the earliest release date for part 4 (task 269).

### Valve's rules
- Minimum "Coming soon": new products ≥ 2 weeks public before release; no downside to a long lead ("two years ahead … just as likely to purchase"). Sources: partner.steamgames.com/doc/store/coming_soon, /doc/store/releasing (read 2026-10-13).
- First titles: also ≥ 21 days between paying the app fee and release. Source: /doc/gettingstarted/onboarding (read 2026-10-13).
- Earliest release = later of (live date + 14 days, app fee paid + 21 days); the build review (3–5 business days, plan ≥ 7) also has to be done.
- Store page review: typically 3–5 business days; submit ≥ 7 business days before the wanted live date. Fixes come back as feedback; otherwise the page is marked "Ready for release". Reviewed once, then free to update. Source: /doc/store/review_process (read 2026-10-13).
- What the review checks: only features and content available at launch (no `PLACEHOLDER` or planned features unless clearly marked); capsules show a readable title or logo; screenshots gameplay only (no concept art, awards, marketing text); description detailed, coherent, no links to other websites. Source: /doc/store/review_process.
- Prerequisites: app created with the app credit (Steam Direct fee $100, /doc/gettingstarted/appfee); everything in the "Your Store Presence" checklist on the app landing page (/doc/store/coming_soon); content survey complete before submitting for review, incl. AI disclosure "Pre-Generated" (/doc/gettingstarted/contentsurvey); required graphics: header 920×430, small 462×174, main 1232×706, vertical 748×896 capsules, screenshots ≥ 1920×1080 16:9, plus library assets (/doc/store/assets); Steamworks permissions "Publish app changes to Steam" and "Manage pricing and discounts" (/doc/store/releasing). All read 2026-10-13.
- Posting: after approval, the green "Post as Coming Soon" button; page goes public, Community Hub and wishlists start; at release Steam e-mails everyone who wishlisted. Source: /doc/store/coming_soon.
- Release date: an exact intended date is always set (hidden); the store shows one of five: exact date, month + year, quarter ("Q3 2023"), year, or none ("Coming Soon"); display switchable freely before release; less specific = listed at the end of the range, none = behind all dated games. The date itself can change until two weeks before it, then it's locked. Weekends hidden in the picker. Source: /doc/store/release_dates (read 2026-10-13).

### Developer checklist
In order; workers never log in, enter credentials or contact Valve (plan 94).
1. Prerequisites done:
   - Store page entered: `task 672: Store page entry checklist and PUB-8 close-out`'s decision answered "entered".
   - Names per D-50 and `decision 78: German store name (PUB-8, D-50): keep «Living Room Trivia» or a localized one?` set in Steamworks: «Living Room Trivia», localized es «Trivia en Familia», de «Wohnzimmer-Quiz» (`plans/17a-store-page.md` "German") (part 1 of masterplan 10, `task 253`; PUB-7 check passed for all three).
   - Content survey complete, incl. AI disclosure (part 9 of masterplan 10, `task 259`; PUB-9).
   - App credit paid (PUB-6, `task 253`; decision 67, D-98: a person); note the payment date (21-day rule).
   - Steamworks "Your Store Presence" checklist all green.
2. Steamworks app landing page: "Mark as ready for review" for the store page, ≥ 7 business days before the wanted live date.
3. Wait for Valve's review (3–5 business days).
4. Fix what Valve returns, each fix where it belongs:
   - texts, capsules, screenshots, AI disclosure text: `plans/17a-store-page.md` (its texts, capsules and "Screenshots" sections), plan 88;
   - system requirements, languages, controller: `17a` "System requirements, languages, controller", plan 88;
   - content survey: part 9's plan (`task 259`);
   - names: part 1's plan (`task 253`).
5. Release date: exact intended date = a placeholder months out; display "Coming Soon" (no date) until part 4 fixes the date; a coarse "Q<n> <year>" is allowed once known.
6. "Post as Coming Soon".
7. Note the live date and the date shown; answer the pm decision "Coming soon page live? date?".
- Wishlists: only Steam's own wishlist and follow buttons; no mailing list, own website, social accounts or marketing.

## Launch (S6)
The release candidate `v1.0.0` goes from `beta` through the release checklist (ST-4), the family's sign-off and Valve's build review to `default`, and the developer presses Release on a date the "Coming soon" rules (ST-3) allow. Then a launch-day checklist and a first week of watching by hand. Every Steamworks step is the developer's; workers write the texts, raise the decisions and record the answers (pm plan 95).

### Valve's rules
2026-10-13, task 706: no web access for the worker (WebFetch/WebSearch denied); rules already read for ST-3 (same day) are reused, the rest is unverified. 2026-10-14, task 862: retried review_process, releasing, uploading, event_tools: WebFetch denied again, marks kept; discounts read by task 1048. Valve's wording wins.
- Release date and lock: exact intended date set in Steamworks, changeable until two weeks before it, then locked; earliest release = later of (Coming soon live + 14 days, app fee paid + 21 days). Source: ST-3 "Valve's rules" above (/doc/store/release_dates, /doc/store/coming_soon, /doc/gettingstarted/onboarding, read 2026-10-13).
- Permissions for releasing: "Publish app changes to Steam" and "Manage pricing and discounts". Source: /doc/store/releasing (read 2026-10-13, ST-3).
- At release Steam e-mails everyone who wishlisted. Source: /doc/store/coming_soon (read 2026-10-13, ST-3).
- Community Hub: starts when the page is posted as Coming soon (/doc/store/coming_soon, read 2026-10-13, ST-3); whether the Discussions forum is open to players before release: unverified (developer: check the app's Community Hub after posting).
- Build review lead time: unverified (developer: check https://partner.steamgames.com/doc/store/review_process). ST-3 only verified the store page review (3–5 business days, submit ≥ 7 before); this plan assumes the same buffer for the build until confirmed.
- What the build review checks (starts, matches the store page, no placeholder content, which branch it reads): unverified (developer: check https://partner.steamgames.com/doc/store/review_process). Rule here anyway: no `PLACEHOLDER(` in the candidate (AGENTS.md; ST-3's store review rule).
- Setting a build live on `default`, the Release button and a scheduled release (time of day, whether it fires by itself): unverified (developer: check https://partner.steamgames.com/doc/store/releasing and https://partner.steamgames.com/doc/sdk/uploading).
- Launch discount: optional, 10–40 % (Valve suggests 10–15 %), 7–14 days, ends 10:00 Pacific; set up only before the release date, on the app landing page below the intended release date; no other discount until 30 days after release and 30 days after it ends; seasonal sales exempt from the latter, not from the release cooldown. Source: https://partner.steamgames.com/doc/marketing/discounts (read 2026-10-14, task 1048); values: PUB-11 in `plans/17-publishing.md`.
- Announcements (event types, per-language texts, scheduling): unverified (developer: check https://partner.steamgames.com/doc/marketing/event_tools).

### Preconditions
All ✓ before the go decision (`Start the launch release candidate v1.0.0?`).
- Decision 95's body predates this table (revised 2026-10-14, task 862): the table wins.

| precondition | how it's checked |
|---|---|
| Coming soon live; earliest release date known | ST-3 `[x]` above with live date and earliest release date (`task 704: Record the Coming soon result (ST-3)`, decision "Coming soon page live? date?") |
| Content target per launch language (decision 21, decision 37, D-75) | `qgen export && qgen report --simulate --locale es,en,de`: ✓ for every language, exit 0 (`app/data/pool.json`, `pool.en.json`, `pool.de.json` vs. `targets.json`; milestone 9 "Done when") |
| Beta test passed (masterplan 10 part 11) | `task 263: write plan: Beta test and S5 close-out`'s plan done, its "S5 beta test passed?" answered passed; S5 row done above |
| Price and account (decision 66, decision 67) | both answered; `task 194` done; PUB-11 in `plans/17-publishing.md` holds price, regional pricing, launch discount |
| Question reports (plan 93) | tasks 699, 859, 700, 860, 701 done: «Enviar» and the copy fallback in the build, `qgen flag`, `qgen flag --pull` |
| Report server live (plan 103) | plan 103 task 4's (`task 868`) setup decision answered with the URL; the URL in the build config (`reportUrl`, plan 93); `curl <url>/health` → `{"ok": true, "api": 1}` |
| Release checklist rows (plan 104) | plan 104 done: ST-4 has the `report` and Steam-offline (`offline`) rows |
| Privacy text (plan 103 task 3) | ST-5 "Privacy" and `PRIVACY.md` written (`task 867`) |
| Modding and Workshop (milestone 15) | `pm milestone list` shows milestone 15 implemented; modding guide URL on the store page (`17a` "Modding") |
| Machines for the store facts | an older laptop (weak machine) and a Steam Deck (borrowed or bought) at hand for "Store facts on the release candidate" |
| Deck review timing (plan 90) | `task 687` done: SW-12 `[x]` in `plans/18-steam-integration.md`; if it says "review in S6", the launch-day row below applies |
| Steamworks app ready | SW-7 `[x]` (App ID, depots, `beta` branch; decision 89); first `beta` upload recorded |
| No placeholders | `grep -rn 'PLACEHOLDER(' app/` empty |

### Timeline
Backwards from the release date R (a weekday ≥ the earliest release date):
- R − 2 weeks: exact date locks (ST-3); set R as the exact date and display it before then.
- R − ≥ 7 business days (until Valve's figure is verified): build submitted for review; so the candidate has passed ST-4 before.
- Before that: candidate on `beta`, manual rows and family sign-off (allow a weekend for the family game).
- Go decision answered → candidate built the same week.

### Release candidate steps
1. Go decision answered `go`.
2. `app/desktop/package.json` `version` → `1.0.0` (decision 91: Game version: single source of truth); commit.
3. `git tag v1.0.0` on that commit (the check never tags).
4. `trivia-steam upload --branch beta` (runs `trivia-release-check`; prints the BuildID; manual prompt: `later`).
5. Manual rows on the Steam-installed `beta` ("Manual rows" above), full release: all of them.
6. Store facts run sheet on the same `beta` install ("Store facts on the release candidate" below).
7. Family sign-off: a family game from `beta` (row `signoff`).
8. Candidate decision `Release candidate v1.0.0 passed?` per "Decision per release candidate", plus a "Store facts" section after the ST-4 rows (the run sheet's answers); answers recorded with `trivia-release-check --manual FILE`.
- Failed: fixes → `1.0.1`, new tag, new candidate decision; a tag is never reused.

### Store facts on the release candidate
Decision 90: Store requirements, languages and controller flags?: final store values are measured on the candidate. The developer's run sheet on the candidate installed through Steam from `beta`; answers go into the candidate decision's "Store facts" section.

| fact | steps | answer |
|---|---|---|
| Installed size | Steam → game → Properties → Installed Files: base alone, then each pack DLC on (decision 110: Regional packs at launch); Linux: also `du -sh` of the install folder | GB per base and per DLC |
| Weak machine | an older laptop (name CPU, RAM, GPU, OS); a full game with video questions on; per row ✓/✗: starts, menus smooth, video plays without stutter, load times (s) | machine + rows |
| Steam Deck | borrowed or bought; the same full game; reuse plan 90's real-Deck rows where they overlap (`plans/18-steam-integration.md` "Steam Deck Verified", `task 685`) | rows |
| Pad only | a full game, menus and «Preguntas marcadas» with a pad only, no keyboard or mouse | ✓, or ✗ with what failed |

Results → Steamworks field values (`plans/17a-store-page.md` "System requirements, languages, controller"; the developer enters them before the build review):
- Storage (Windows, Linux): installed size rounded up to the next 0.5 GB; DLC sizes on each DLC's own page.
- Minimum (OS, Processor, Memory, Graphics): the weak machine if it passed; else the author's laptop, with a note.
- Recommended: unchanged unless a run says otherwise.
- Controller ("Xbox controllers"): pad-only ✓ → Full; ✗ → Partial, with what failed.
- Deck: findings → plan 90.

### Launch-day checklist
In order, Steamworks (partner.steamgames.com, the app's landing page); menu names as known 2026-10, Valve's UI wins.
| row | steps |
|---|---|
| Build review passed | App landing page: build review status passed for the candidate's BuildID; issues → answer "Released?" with `Valve's build review returned issues` |
| Candidate live on `default` | SteamPipe → Builds → the passed candidate's BuildID (Desc `v1.0.x <sha>`) → "Set build live on branch" `default` → Preview → Set live; never from the repo (decision 84: SteamCMD source and depot split). Check: `default` and `beta` show the same BuildID |
| Price | Store & release / Pricing: base and regional prices per PUB-11 (`plans/17-publishing.md`, decision 66), entered and approved earlier (`plans/17a-store-page.md` "Content survey and pricing: entry"); check unchanged and approved |
| Launch discount (if PUB-11 has one) | App landing page, below the release date (not the discount dashboard): launch discount for R, % and length per PUB-11; only before release (Valve's rules above) |
| Store languages = shipped | Store page → Supported languages: tick exactly what the build ships (see "Languages to compare") |
| Discussions open | Community Hub → Discussions: open |
| Privacy policy on the store page | ST-5 "Privacy" → "Where it goes on Steam" (plan 103 task 3): the store text in every store language, the `PRIVACY.md` URL if a field takes one |
| Modding guide link | Store page "Modding" text (`17a` "Modding", milestone 15) with the guide URL, every store language |
| Store facts entered | installed size (base + each DLC), requirements and controller flag match the candidate decision's "Store facts" |
| Report server answers | `curl <url>/health` → `{"ok": true, "api": 1}` on launch day |
| Deck review | Only if SW-12 says "review in S6" (plan 90): app → Steam Deck Compatibility → request review; result → plan 18 |
| Release | App landing page → Release: press Release on R (or check the scheduled release fired); store page shows the game buyable |
| Announcement | Community → Events & Announcements → new event, type release/launch, texts per language from "Announcement texts" (plan 95 task 2) |

### Languages to compare
- Store (`plans/17a-store-page.md` "Supported languages", decision 26, decision 27): English, Spanish – Latin America, Spanish – Spain, German; interface ✓, subtitles ✓, audio ✗.
- Shipped UI catalogs (`app/client/src/locales/`, `UI_LANGS`): `es`, `es-ES`, `en`, `de` (`xx` dev only).
- Shipped question pools (`app/data/`): `pool.json` (es); `pool.en.json`, `pool.de.json` missing on 2026-10-13. A language without its pool can't be ticked as a launch language (precondition "content target").

### Announcement texts
Per language, written by plan 95 task 2 (`task 707`, 2026-10-13); posted by the developer on launch day (Community → Events & Announcements, one text per Steam language). Workers never post.
- Placeholders: `<n_es>`, `<n_en>`, `<n_de>` = questions per language from `qgen report` (filled by `task 708: Release candidate v1.0.0`).
- Reports (revised 2026-10-14, task 862): the in-game send (plan 93: flag, «Preguntas marcadas», «Enviar»; «Copiar» when sending fails); privacy: one sentence pointing to the store page's privacy policy (ST-5 "Privacy"); one factual line on mods from the Workshop (milestone 15). UI words as in `app/client/src/locales/`.
- Facts as of 2026-10-13: launch modes = gamemaster mode and «Solo o en grupo» (plan 13; multiplayer later, milestone 11 out of scope); names per D-50 and decision 78 (German: «Wohnzimmer-Quiz» as `plans/17a-store-page.md` "German" has it, final since PUB-7 passed, decision 176; task 1071, 2026-10-14); UI words from `app/client/src/locales/`; AI wording from `plans/17-publishing.md` "AI disclosure" (`17a` has no AI text yet: if PUB-9's final text differs, follow it).
- No marketing claims, no links outside Steam. Body in Steam's BBCode. Forum name («Discusiones», "Diskussionen"): use Steam's own label in that language.
- Spanish: Spanish – Latin America gets es-419 as written; Spanish – Spain the same text with the es-ES deltas applied.

#### English
- Title: `Living Room Trivia is out now`
- What's new (1.0.0): `First release: gamemaster mode and «Alone or as group», questions in Spanish, English and German.`
- Body:
```
Living Room Trivia is a trivia game for the TV: the family plays together as one team, and 12 right answers in a row win the game. A wrong answer ends it.

Two modes:
[list]
[*]Gamemaster mode: one person runs the game for the others: difficulty, number of levels, jokers, video and audio questions; they can skip, replace or undo a question.
[*]Alone or as group: one player, or everyone as one team, without a gamemaster; pick an age group and play with the standard jokers.
[/list]
Five jokers; questions with images, audio and video. Gamepad, keyboard or mouse. Runs offline; no account needed.

Languages (interface and questions):
[list]
[*]Spanish (Latin America and Spain): <n_es> questions
[*]English: <n_en> questions
[*]German: <n_de> questions
[/list]

Questions, hints and translations were drafted with AI (Claude), fact-checked with web search and reviewed by a person or by a second AI check before they went into the game. Images and sounds are by people and listed in the game's Credits (menu, Esc). Nothing is generated while you play.

Mods: subscribe in the Steam Workshop, then turn them on in the game's Mods screen.

A wrong or unclear question? Flag it in the game (flag icon or M), open "Flagged questions" in the menu (Esc) and press "Send". If sending fails, "Copy" copies the report text. What a report contains and how long it is kept: the privacy section on this store page.
```

#### Spanish (es-419)
- Title: `Trivia en Familia ya está disponible`
- What's new (1.0.0): `Primera versión: Modo anfitrión y «Solo o en grupo», preguntas en español, inglés y alemán.`
- Body:
```
Trivia en Familia es un juego de preguntas para el televisor: la familia juega unida, como un solo equipo, y 12 respuestas correctas seguidas ganan la partida. Una respuesta incorrecta la termina.

Dos modos:
[list]
[*]Modo anfitrión: una persona maneja la partida para los demás: dificultad, número de niveles, comodines, preguntas con video y audio; puede saltar, cambiar o deshacer una pregunta.
[*]Solo o en grupo: una persona sola, o todos como un equipo, sin anfitrión; se elige el grupo de edad y se juega con los comodines estándar.
[/list]
Cinco comodines; preguntas con imágenes, audio y video. Control, teclado o mouse. Funciona sin internet; no hace falta cuenta.

Idiomas (interfaz y preguntas):
[list]
[*]Español (Latinoamérica y España): <n_es> preguntas
[*]Inglés: <n_en> preguntas
[*]Alemán: <n_de> preguntas
[/list]

Las preguntas, las pistas y las traducciones se redactaron con IA (Claude), se verificaron con búsquedas en la web y las revisó una persona o una segunda revisión con IA antes de entrar al juego. Las imágenes y los sonidos son obra de personas y figuran en los créditos del juego (menú, Esc). Nada se genera mientras juegan.

Mods: se suscriben en el Workshop de Steam y se encienden en la pantalla Mods del juego.

¿Una pregunta incorrecta o confusa? Márquenla en el juego (icono de bandera o M), abran «Preguntas marcadas» en el menú (Esc) y presionen «Enviar». Si no se puede enviar, «Copiar» copia el texto del reporte. Qué se envía y cuánto tiempo se guarda: la sección de privacidad de esta página de la tienda.
```

#### Spanish (es-ES deltas)
Same title, what's new and body, with:
- `video` → `vídeo` (both places)
- `Control, teclado o mouse` → `Mando, teclado o ratón`
- `mientras juegan` → `mientras jugáis`
- `Márquenla` → `Marcadla`, `abran` → `abrid`, `presionen` → `pulsad`

#### German
- Title: `Wohnzimmer-Quiz ist erschienen`
- What's new (1.0.0): `Erste Version: „Spielleitermodus“ und „Allein oder in der Gruppe“, Fragen auf Spanisch, Englisch und Deutsch.`
- Body:
```
Wohnzimmer-Quiz ist ein Quizspiel für den Fernseher: Die Familie spielt zusammen als ein Team, und 12 richtige Antworten in Folge gewinnen das Spiel. Eine falsche Antwort beendet es.

Zwei Modi:
[list]
[*]Spielleitermodus: Eine Person leitet das Spiel für die anderen: Schwierigkeit, Anzahl der Stufen, Joker, Video- und Audiofragen; sie kann eine Frage überspringen, austauschen oder zurücknehmen.
[*]Allein oder in der Gruppe: eine Person allein oder alle als ein Team, ohne Spielleitung; Altersgruppe wählen und mit den Standard-Jokern spielen.
[/list]
Fünf Joker; Fragen mit Bildern, Audio und Video. Gamepad, Tastatur oder Maus. Läuft offline; kein Konto nötig.

Sprachen (Oberfläche und Fragen):
[list]
[*]Spanisch (Lateinamerika und Spanien): <n_es> Fragen
[*]Englisch: <n_en> Fragen
[*]Deutsch: <n_de> Fragen
[/list]

Fragen, Hinweise und Übersetzungen wurden mit KI (Claude) entworfen und per Websuche auf Fakten geprüft; vor der Aufnahme ins Spiel hat sie ein Mensch oder eine zweite KI-Prüfung durchgesehen. Bilder und Klänge stammen von Menschen und stehen im Spiel unter „Mitwirkende“ (Menü, Esc). Beim Spielen wird nichts generiert.

Mods: im Steam-Workshop abonnieren, dann im Mods-Bildschirm des Spiels einschalten.

Eine Frage ist falsch oder unklar? Im Spiel melden (Fahnen-Symbol oder M), im Menü (Esc) „Gemeldete Fragen“ öffnen und „Senden“ drücken. Geht das Senden nicht, kopiert „Kopieren“ den Text der Meldung. Was gesendet und wie lange es gespeichert wird: der Abschnitt „Datenschutz“ auf dieser Shop-Seite.
```

### First week
- Developer daily: `qgen flag --pull` (sent reports → `needs_work`, plan 93); Community Hub discussions and the store reviews.
- Report server: `trivia-report-server tail` (plan 103) for 429 and 5xx counts; many 5xx or a dead `/health` → a task in plan 103.
- To pm:
  - question reports: sent ones arrive via `qgen flag --pull`; pasted copy-fallback text (Discussions, e-mail) into `qgen flag`, or into a pm task if unsure;
  - bugs: steps to reproduce, version and pool hash from the credits screen, platform (Windows, Linux, Deck);
  - review themes: one line each.
- Each bug → a task in its owning plan or a `plans/backlog.md` row.
- Hotfix (wrong answer, crash): version bump (`1.0.1`), commit, new tag, ST-4 checklist (content-only if only `app/data/` changed), `beta`, then `default`; patch flow: "Content updates (ST-5)" below.
- Result via decision "First week after launch: what came in?" (plan 95 task 5).

## Content updates (ST-5)
After launch, new and fixed questions reach players only as Steam patches: a new version, the release checklist (ST-4, usually its content-only variant), `beta`, then `default` by hand. Steam delivers the update; the game makes no new request. This is the content half of ST-5 (pm plan 96); the reports half is pm plan 93 + pm plan 103. Steam build only (decision 111): no steps without Steam.

### Valve's rules
2026-10-14, task 713: no web access for the worker (WebFetch denied); Valve's wording wins.
- Review for an update set live on `default` after release: unverified (developer: check https://partner.steamgames.com/doc/store/updates). Assumed none (only the first build is reviewed); if Valve says otherwise, add the lead time to "Patch path" step 10.
- Event type for patch notes ("Small update / patch notes" vs "Regular update"), per-language texts: unverified (developer: check https://partner.steamgames.com/doc/marketing/event_tools). Working rule until checked: content-only patch = "Small update / patch notes"; full patch (a "Changes" section) = "Regular update".

### Cadence
- Decision 96: monthly, only if ≥ 100 new approved per launch language or a player-reported fix is waiting.
- New approved per language: `qgen patch-notes` (newest `v*` tag → working tree), "added" per locale.
- Hotfix (wrong answer, crash): any time, no cadence wait.
- A non-base bundle × locale reaching the bar: its pool, its `languages` entry, its DLC store language block (plan 187) in the next content patch; the patch notes count it. Topic bundles: none ships before all five have 2000+ approved (decision 520: Topic bundles below 2000 approved: ship or hold?).

### Patch path
1. Questions: `qgen batch` per `authoring/RUNBOOK.md` (`--translate es|es-ES|en|de|<zh>` for the translations, D-107; `--translate <zh> --bundle chinese-base` for Chinese).
2. Reports: `qgen flag --pull` (players' reports, report server, plan 103); `qgen flag` for pasted copy-fallback text; both → `needs_work`; `qgen rework` only when the developer asks.
3. `qgen export`, then `qgen validate` (clean; also guards id continuity against the newest tag).
4. `qgen patch-notes`: draft notes (counts only, decision 97); check kind and save version.
5. `version` in `app/desktop/package.json`: patch `x.y.Z+1`; minor on a `SAVE_VERSION` change (decision 91).
6. Per-commit checks (AGENTS.md), commit, `git tag v<x>` (never reuse a tag).
7. `qgen patch-notes v<prev> v<x>` (both explicit: after tagging, the default would be `v<x>` itself) → `work/steam/v<x>/patch-notes.md` (Markdown + Steam event drafts es, en, de).
8. `trivia-steam upload --branch beta` (release check: automated `report` step (`/health`) on every run; manual prompt `later`).
9. ST-4 manual rows on the Steam-installed `beta` (plan 104):
   - content-only: `offline` (Steam in offline mode, a game to level 3 hitting new questions) + `signoff` (the developer's OK);
   - `beta-save` on a save change;
   - `locale` when a zh pool is new;
   - full patch: every row, incl. the manual `report` row.
10. Candidate decision `Release candidate v<x> passed?` per "Decision per release candidate".
11. Developer: SteamPipe → Builds → the BuildID → "Set build live on branch" `default`; check `default` = `beta`.
12. Developer: Community → Events & Announcements → new event from the draft, one text per language (type: "Valve's rules" above); append the texts to "Patch notes" below.

### Hotfix path
- Wrong answer: fix in the source pool (`qgen rework` when the developer asks, or drop by status), then steps 3–12; same day if needed.
- Crash: a task in the plan of the code involved; kind `full`, so every manual row.
- Version: next patch number; no cadence wait (decision 96).

### What a patch may not do
- Change game rules or the save shape silently: a code change → kind `full` + a hand-written "Changes" section in the notes; a `SAVE_VERSION` change → minor version + `beta-save`.
- Delete a question: dropped = status change in `questions.json`.
- Add a network request, update check or remote content: the clicked report stays the only request.
- Ship report-server changes: they deploy apart (`trivia-report-server deploy`, plan 103).
- Workers never log in to Steamworks, set builds live, post events or contact players.

### Patch notes
Event texts as posted, newest last (one entry per patch: version, date, BuildID, texts per language).
- (none yet)

## Privacy (ST-5)
Texts for question reports sent to the report server (plan 103, written by task 867 on 2026-10-13 from plan 103's API contract, "Data" and "Retention"; the Worker wasn't built yet: task 865/866 must keep to it or edit these texts). The long version is the public `PRIVACY.md` at the repo root; the store text and the in-game dialog text are short versions of it. Telemetry (milestone 14): one more paragraph per language in the store text below and a `PRIVACY.md` sub-section, written by task 889 on 2026-10-14 from `report-server/src/validate-telemetry.ts`, `app/client/src/engine/telemetry.ts` and `app/desktop/telemetry.mjs` as built.

### Where it goes on Steam
- Valve's public Steamworks docs name no privacy-policy field (checked 2026-10-13: the `partner.steamgames.com/doc` store, onboarding and marketing pages; "privacy policy" appears only as Steam's own policy in the Rules & Guidelines).
- Steps for the developer (before the build with «Enviar» goes to `default`):
  - Steamworks → app → Edit Store Page: look for a privacy-policy or EULA/legal field (tabs "Basic Info", "Special Configuration"); if one takes a URL: `https://github.com/rubenmoor/trivia/blob/main/PRIVACY.md`
  - in any case: Edit Store Page → "Description" → "About This Game", per language (English, Spanish – Latin America, Spanish – Spain, German): append the store text below as the last paragraph (heading in Steam's BBCode `[h2]`)
  - Preview, then Publish; the store review sees it with the next change
  - telemetry paragraph: publish the updated store text in the same release as the first build with telemetry (plan 110's checklist runs it); until then: first paragraph only, with "No analytics, no ads." / «Sin analítica ni publicidad.» / „Keine Analyse, keine Werbung.“ before the "Full text" sentence
- Plan 95's launch-day checklist checks it is on the page in every store language.
- A full EU privacy notice may need the controller's name and contact; `PRIVACY.md` names the game's Steam Discussions as contact. Add an address there if the developer wants one.

### Store text
English:
```
[h2]Privacy[/h2]
The game runs offline. Only if you press "Send" on a marked question does it send a report: question id and language, the question as shown, your note, game and pool version, and a one-time Steam ticket that proves a real copy. Kept: those fields, without Steam account id, IP address or name, until the developer downloads them, at most 90 days. Cloudflare hosts the server, Valve checks the ticket. Full text: PRIVACY.md in the game's repository.

[b]Anonymous gameplay data (opt-in)[/b]: off unless you say yes at the first start; change it any time in the menu (Esc). When the game closes it sends a random install id and, per game, mode, language, levels, result and jokers used, and per answered question its id, right or wrong, level and jokers: to tune question difficulty. No names, no Steam account id, no IP address; a one-time Steam ticket proves a real copy. Kept until the developer downloads it, at most 30 days. Turning it off deletes the unsent data. Nothing else is sent; no third-party analytics, no ads.
```
Spanish (es-419 and es-ES, no deltas):
```
[h2]Privacidad[/h2]
El juego funciona sin internet. Solo al presionar «Enviar» en una pregunta marcada envía un reporte: id e idioma de la pregunta, la pregunta tal como se vio, la nota, versión del juego y del banco de preguntas, y un ticket de Steam de un solo uso que demuestra una copia real. Se guardan esos datos, sin id de la cuenta de Steam, sin dirección IP ni nombre, hasta que el desarrollador los descarga, como máximo 90 días. Cloudflare aloja el servidor y Valve verifica el ticket. Texto completo: PRIVACY.md en el repositorio del juego.

[b]Datos de juego anónimos (opcional)[/b]: desactivados salvo que se acepten en el primer inicio; se cambian cuando se quiera en el menú (Esc). Al cerrar, el juego envía un id de instalación aleatorio y, por partida, modo, idioma, niveles, resultado y comodines usados, y por pregunta respondida su id, si fue bien o mal, nivel y comodines: para ajustar la dificultad de las preguntas. Sin nombres, sin id de la cuenta de Steam, sin dirección IP; un ticket de Steam de un solo uso demuestra una copia real. Se guardan hasta que el desarrollador los descarga, como máximo 30 días. Al desactivarlos se borran los datos no enviados. No se envía nada más; sin analítica de terceros ni publicidad.
```
German:
```
[h2]Datenschutz[/h2]
Das Spiel läuft offline. Nur bei „Senden“ an einer markierten Frage geht eine Meldung hinaus: ID und Sprache der Frage, die Frage wie angezeigt, die Notiz, Spiel- und Poolversion sowie ein einmaliges Steam-Ticket als Nachweis einer echten Kopie. Gespeichert werden diese Angaben ohne Steam-Konto-ID, IP-Adresse oder Namen, bis der Entwickler sie abruft, höchstens 90 Tage. Cloudflare betreibt den Server, Valve prüft das Ticket. Volltext: PRIVACY.md im Repository des Spiels.

[b]Anonyme Spieldaten (freiwillig)[/b]: aus, solange beim ersten Start nicht zugestimmt; jederzeit im Menü (Esc) änderbar. Beim Schließen sendet das Spiel eine zufällige Installations-ID und pro Spiel Modus, Sprache, Stufen, Ergebnis und benutzte Joker, pro beantworteter Frage ihre ID, richtig oder falsch, Stufe und Joker: um die Schwierigkeit der Fragen abzustimmen. Keine Namen, keine Steam-Konto-ID, keine IP-Adresse; ein einmaliges Steam-Ticket belegt eine echte Kopie. Gespeichert, bis der Entwickler sie abruft, höchstens 30 Tage. Ausschalten löscht die ungesendeten Daten. Sonst wird nichts gesendet; keine Analyse durch Dritte, keine Werbung.
```

### Dialog text (plan 93's send confirmation)
- Impersonal, so `es` and `es-ES` share one text (no `es-ES` key).
- es: «Se envían la pregunta tal como se vio, la nota, el idioma y la versión del juego, con un ticket de Steam de un solo uso.» / «No se guarda la cuenta de Steam ni la IP; se borra al descargarse, a más tardar en 90 días.»
- en: "Sends the question as shown, the note, its language and the game version, with a one-time Steam ticket." / "No Steam account or IP is kept; deleted once downloaded, after 90 days at most."
- de: „Gesendet werden die Frage wie angezeigt, die Notiz, die Sprache und die Spielversion, dazu ein einmaliges Steam-Ticket.“ / „Steam-Konto und IP werden nicht gespeichert; gelöscht nach dem Abruf, spätestens nach 90 Tagen.“

## Tasks
- [x] ST-1 Resolve OQ-29..OQ-37 and record each answer in `decisions.md` (phase S2). *Done 2026-10-14: D-63, D-74, D-75, D-77, D-78, D-80, D-98, D-102, D-103 (OQ-45 Freesound); OQ-34 D-50, OQ-36 D-38.*
- [x] ST-2 Add the new files to `README.md`, the Steam track to `project.md`, the questions to `open-questions.md` and D-34. *2026-10-07: done with this plan; keep `project.md` in sync from now on.*
- [ ] ST-3 Steam "Coming soon" page live (after PUB-8, SW-7). *Plan: pm plan 94 (checklist with Valve's cited rules, pm decision "Coming soon page live? date?").*
- [x] ST-4 Release checklist: build from a tagged commit, `qgen.py validate` clean, credits complete, offline test, Deck test, family sign-off. *Done 2026-10-13 (pm plan 92): "Release checklist (ST-4)" above; `trivia-release-check` tag gate, kind full/content-only, credits both ways, manual rows. First full run: part 4's release candidate (task 269). Updated 2026-10-13 (pm plan 104): `offline` = Steam in offline mode with save and copy-fallback checks, `report` row and step. Updated 2026-10-14 (task 942): `mods` step, `workshop` row. Updated 2026-10-14 (task 1010): `mods-restart` row. Updated 2026-10-14 (task 895): `telemetry` row. Updated 2026-10-16 (task 1473): `multiplayer` step, `multiplayer-pads` row.*
  - S6 part 2 done 2026-10-13 (pm plan 91: Version numbers and patch-safe saves; no ST-row of its own): one version in `app/desktop/package.json`, pool hash, both on the credits screen; running games survive dropped questions; `qgen validate` guards id continuity against the newest `v*` tag (`18`, `12`).
- [ ] ST-5 Post-release: content update cadence, how question reports are collected.
  - [x] Reports half done 2026-10-13 (pm plan 93, decision 93): «Enviar» / «Enviar todas» in «Preguntas marcadas» → shell main posts to plan 103's `POST /reports` with a Steam ticket (`report:*` IPC, `app/desktop/report.mjs`); copy per flag and all as fallback (text format decision 142); `qgen flag` (pasted text) and `qgen flag --pull` (server, ledger `state/reports-pulled.json`) → `needs_work`. URL: `reportUrl` in `app/desktop/package.json`.
  - [ ] Cadence half: pm plan 96. Path and cadence (decision 96) in "Content updates (ST-5)" above (2026-10-14, task 713); `qgen patch-notes` (task 712); open: the first content patch.
  - Privacy texts done 2026-10-13 (task 867): `PRIVACY.md`, "Privacy (ST-5)" above (store text, dialog text, Steamworks steps).
  - Server half, part 1 done 2026-10-14 (task 865): `report-server/` (Cloudflare Workers + D1, plan 103 API v1): reports, pull/ack, `/health`, rate limits (vars `RATE_USER` 20, `RATE_TOTAL` 1000 per UTC day), kill switch `REPORTS_OPEN`, cron 03:00 UTC (past `rate` days, reports > 90 days); `trivia-report-server dev` with fake `dev-*` tickets; real Steam check: task 866. Free tier (plan 103's figures, not re-checked: no web access in task 865; task 868 checks them on Cloudflare's pricing pages at signup): Workers 100k requests/day, 10 ms CPU/request, cron included; D1 5 GB, 5M rows read and 100k rows written/day. Our load: ≈ 4 row writes per report.
  - Server half, part 2 done 2026-10-13 (task 866): real Steam check in `report-server/src/steam.ts`.
    - Source, checked 2026-10-13: partner.steamgames.com/doc/webapi/ISteamUserAuth (`GET https://partner.steam-api.com/ISteamUserAuth/AuthenticateUserTicket/v1/`, `key` publisher key, `appid`, `ticket` hex, `identity` = the string given to `GetAuthTicketForWebApi`; only tickets made with it pass) and /doc/features/auth "Backend Server Session Tickets" (partner host, publisher key). Plan 103's contract unchanged.
    - Response shape not on Valve's pages (they say only "returns the 64-bit SteamID"): built on the known `{"response": {"params": {"result": "OK", "steamid", "ownersteamid", "vacbanned", "publisherbanned"}}}` / `{"response": {"error": {"errorcode", "errordesc"}}}`; task 868's first real report confirms it.
    - `error`, result not `OK`, `publisherbanned` → 401; HTTP error, other JSON, timeout 5 s, network error → 502; `STEAM_WEB_API_KEY` or `STEAM_APP_ID` unset → 502 (half set-up fails safe). Key, ticket and SteamID never logged or returned.
  - Server half, part 4 done 2026-10-17 (task 868, decision 147): deployed at `https://trivia-reports.trivia-question-reports.workers.dev` (`workers.dev`), D1 `trivia-reports` id in `report-server/wrangler.toml`, `/health` → `{"ok":true,"api":1}`, `reportUrl` set. Open: `STEAM_APP_ID` var empty until Steamworks gives the App ID (until then every report → 502, copy fallback); first real-ticket report then confirms the Steam response shape. Free-tier figures above not re-checked (no web access in task 868).
  - [x] Server half done 2026-10-17 (pm plan 103, close-out task 869): API v1 on Cloudflare Workers + D1 (decision 117: wrangler from nixpkgs, `trivia-report-server`), retention (acknowledged → deleted, unacknowledged 90 days, `rate` rows after their day), live at `reportUrl` (decision 147). Open outside the plan: `STEAM_APP_ID` (Steamworks), first real-ticket report. How-tos: README "Run the report server locally", "Deploy the report server, rotate secrets".
  - Telemetry route: plan 105 (task 884: `POST /telemetry`, pull/ack, own tables and limits, same Worker).
