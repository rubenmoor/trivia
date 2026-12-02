# RUNBOOK — Making a batch of questions with an LLM

This is the **only** procedure for an LLM (for example Claude Code) asked to make, generate, add, review or approve new questions. Follow it exactly. Don't add steps, skip steps or improvise around a failure. Why it works this way: `plans/19-repo-layout.md`, D-36.

One command does all the work: choosing subcategories, drafting, rating, fact-checking, revising, merging, finding media, reviewing each question and its media, recording the decisions, exporting the playable pool, and writing a report. The judgement calls happen inside that command, in prompts the developer maintains (`authoring/tools/prompts/`).

## Steps

1. **Check the tree.** Run `git status --porcelain`. If it prints anything, stop and tell the user: "The working tree has uncommitted changes; commit or stash them before a batch." Don't commit or stash them yourself. Under `pm run`: see below.
2. **Run the batch.** In the repo root, run:

   ```sh
   qgen batch
   ```

   Outside the dev shell, use `nix develop -c qgen batch`. This writes questions for the `base` bundle, drafted in English (plan 148). Give it no arguments, with one exception: if the user names a bundle ("make Colombia questions", "a batch for the colombia bundle"), run `qgen batch --bundle <id>` with that bundle's id from `app/data/bundles.json`. If the user names a language ("translate questions into German", "Spanish questions"), run `qgen batch --translate <locale>` with that language's locale instead (D-87): `es` (Latin American Spanish, also plain "Spanish"), `es-ES` (Spain's Spanish), `en`, `de`; if they name a bundle too ("translate the Colombia questions into English"), add `--bundle <id>`. If the user asks for sound or video questions ("multimedia questions", "questions with audio", "from Commons media"), run `qgen batch --media-first` instead (see "Media-first batches" below); it takes no other arguments. If the developer asks to copy `base` questions into `chinese-base` (the fit pass), run `qgen batch --bundle chinese-base --from base` (see "Copy into chinese-base" below). If the developer asks for Traditional Chinese (`zh-Hant`), run `qgen batch --translate zh-Hant --bundle chinese-base` (see "zh-Hant by conversion" below). Use the same command, with the same `--bundle`, `--translate`, `--media-first` or `--from`, every time you rerun it in step 3. It takes from several minutes to an hour; let it finish. When Claude's usage limit is hit, it says so, waits until 5 minutes after the reset (possibly hours) and continues by itself; let it wait.
3. **Act on the exit code:**

   | Exit code | Meaning | What you do |
   |---|---|---|
   | 0 | The batch is done | Go to step 4 |
   | 75 | Claude's usage limit without a reset time it could read | Stop. Tell the user the batch stopped at a usage limit and quote the message, including the reset time. When the user says to continue, go back to step 2 (same command) |
   | 1 | A step failed | Run step 2 again. If it fails at the **same step three times in a row**, stop and give the user the last 30 lines of output verbatim (they end with the `claude:` line) |
   | 1 | The output ends with "`qgen validate` failed. Stop and report the output." (the final check, not a step) | Don't rerun: stop and give the user the validate errors verbatim |
   | other | Unexpected | Stop and give the user the last 30 lines of output verbatim |

   If the output says "More than one unfinished batch", stop and ask the user which one to finish. If it says a batch "is unfinished and writes for bundle …", stop and tell the user. Run the command it names only if they say so. If it says "<run> is an unfinished media-first run" or "unfinished batch run" (the open run is of the other mode, decision 646), stop and tell the user; run the command it names only if they say so. Under `pm run`, "stop" and "tell the user" mean a pm decision: see below.
4. **Commit.** Run exactly the two `git add` / `git commit` lines printed after "Commit exactly this:". Nothing else goes into the commit. Don't push unless the user asks. Under `pm run`: stage only, see below.
5. **Report.** Tell the user the "Done:" line, the `claude:` line (calls, tokens, $; printed last, also on a failure or stop, decision 208), the path of the report (`authoring/reports/<batch>.md`; `tr-<locale>-<n>.md` for a translation run), and that they can check the questions at http://127.0.0.1:8001/review?batch=<batch> (run `trivia-authoring`). Quality control of the batch follows `authoring/QC.md`; it is the developer's, not part of this procedure. Under `pm run`: into the task's note, see below.

## Under `pm run`

A pm worker (environment `PM_WORKER=1`) follows the steps above with these changes; everything else holds as written. `<task>` is the worker's task id (`PM_TASK`), `<batch>` the run's name from the output.

- **Step 1:** `tasks.sql` alone in `git status --porcelain` doesn't count as dirty; anything else does: stop as below.
- **Step 2:** run it in the foreground with the longest Bash timeout (`3600000`); a timeout isn't a failure: run the same command again (it resumes).
- **Step 3, "stop":** never wait for an answer in the session. Instead:
  - `pm decision add "<subject>" --body - <<'EOF'` with the body below; prints the decision id
  - `pm task-pending-decision <task> <id>`
  - stage nothing, don't `pm task done`; end the turn
  - health ✗ (decision 414: reviews don't gate generation): the run goes on, never a stop. A ✗ warning on stderr (`warning: <run> fails … thresholds`) or a ✗ in the run's report → `pm decision list --grep "<run>: health"`; none → `pm decision add "<run>: health ✗, look at it?"` with the warning verbatim as body (once per run, for every bundle and locale); never `pm task-pending-decision`; finish the task as usual
- **Step 3, exit 1 at the same step three times in a row:** no decision (decision 205); the queue doesn't wait for the developer on script bugs:
  - partial batch: `qgen validate`; passes → `git add authoring/data` (`work/<batch>` stays); fails → stop as above, subject `<batch>: qgen validate fails after <step>`, body its output
  - fix task in the batch task's plan: `pm task add <plan> "Fix qgen <step>: <cause>" --priority 0`; body: failing step, last 30 lines, your read-only diagnosis (file, cause, suggested fix), how to check it
  - resume task in the same plan: `pm task add <plan> "Finish <batch> after task <fix id>: <fix subject>" --priority -99`; body: follow this RUNBOOK, plain `qgen batch` resumes
  - `pm task done <task> "<YYYY-MM-DD>, stopped at <step>; fix: task <id>, resume: task <id>"`
  - still never edit qgen code yourself (Never, below)
- **Subjects and bodies:**

  | Case | Subject | Body |
  |---|---|---|
  | exit 75 | `Continue <batch> after the usage limit?` | the usage-limit message, incl. the reset time |
  | health ✗ (not a stop) | `<run>: health ✗, look at it?` | the warning verbatim |
  | other exit code | `<batch>: exit <code>, how to go on?` | last 30 lines verbatim |
  | "More than one unfinished batch" | `Which unfinished batch to finish?` | the message |
  | "is unfinished and writes for bundle …" | `Unfinished batch for another bundle: run the named command?` | the message |
  | "is an unfinished … run; this command doesn't finish it" | `Unfinished run of the other mode: run the named command?` | the message |
  | step 1: dirty tree | `Dirty tree before <task>'s batch: what to do?` | `git status --porcelain` |

- **Step 4:** run exactly the printed `git add` line(s); don't run the printed `git commit` (pm commits as "task N: …"). Same for `qgen rework`.
- **Step 5:** `pm task done <task> "<YYYY-MM-DD>, Done: <the Done: line>, <the claude: line>, report <path>"`.
- **Every stop** (decision, fix task, `pm task done`): the `claude:` line of each `qgen` run in the task goes into the task's note or the decision's body (decision 208).

## Never

- Edit `authoring/data/questions.json`, `app/data/pool.json` or anything in `work/` by hand.
- Pick, change or judge media yourself, or search Commons yourself.
- Change prompts, `qgen.py`, `media.py` or the subcategory list to get past a failure.
- Run `qgen concepts`, or pass arguments to `qgen batch` other than a `--bundle`, `--translate`, `--media-first` or `--from base` the user named. `--files` and `--until` (media-first) are the developer's. They exist for the developer's debugging.
- Create bundles (`qgen bundle new`), run `qgen taxonomy`, or edit any bundle's categories or category names (`names.<locale>.json`). That is the developer's call.
- Approve, reject or revise questions that `qgen batch` marked `needs_work`. The developer decides those in the review tool, or asks for `qgen rework`: then run exactly that (with `--batch` only if the user names one), act on the exit code as in step 3, and commit what it prints.

## Media-first batches

`qgen batch --media-first` makes questions the other way round (plan 203, `milestone 21: add 1000 multimedia questions to the base bundle`): it starts from a free sound or video file on Wikimedia Commons and designs the question around it. Use it only when the user asks for sound or video questions; plain `qgen batch` otherwise. Same steps 1 to 5, same exit codes, same commit and report.

- `base` only, English; no `--bundle`, `--subcategories` or `--count`.
- Run name `batch-<n>` (one counter), `run.json` mode `media-first` (decision 646). A plain run is never resumed by `--media-first`, nor the reverse: the command stops and names the one that finishes the open run; that is a stop (step 3), not a failure.
- Run size: files in seed-yield order until 120 designed questions (about 100 approved) or the inventory runs out.
- Steps: inventory → probe → triage → design → giveaway → english-keys → rate → factcheck → revise → apply → rate → factcheck → merge → media (background image only) → sheets → review → fix → giveaway → research (background only) → media → sheets → review → record → audit → export → sync → batch-report → validate.
- Questions with `media.excerpt` go into the playable pools with it (`pool_export.MEDIA_PLAY_FIELDS`).
- Never touch the ledger `work/media-first/files.jsonl` or the survey `work/media-survey/`; the batch maintains them.
- After the merge the run deletes the cached files it downloaded that no pool pick (any checkout's pools, `app/data/`, `mods/`) or other unfinished run uses (task 2140; prints count and GB freed); `trivia-media sync --prune` does the same for the whole cache (picks of every git worktree incl. `../trivia-review`, `app/data/` and `mods/` are kept).
- After a batch's spot check and QC (`authoring/QC.md`), `qgen gc` (`--dry-run` first) deletes that batch's `work/<batch>/sheets/` (finished rework runs too, once every question they touched has a human review or a later one) and the frames, thumbs and pictures of probes only finished, checked batches use (`probe.json`, `speech.txt`, `ocr.txt` stay); the review page then shows no picture for them.

## Copy into chinese-base

`qgen batch --bundle chinese-base --from base` is the fit pass (plan 230, `milestone 12: To China!`): it reads approved `base` questions in English and decides per question whether a Chinese family would find it fair and familiar, then copies the ones that fit into `chinese-base`. Run it only when the developer asks. Same steps 1 to 5, same exit codes; commit what it prints.

- One command, no other arguments; `--dry-run` first when the developer asks for counts and cost (next run's sources by subcategory, no calls, nothing written).
- Refuses (a stop, step 3) without `prompts/fit.md`, without the bundle's `rule`/`voice`, or when `authoring/data/bundles/chinese-base/from-base.json` misses a `base` subcategory with approved questions.
- Run `fit-<n>` (`run.json` mode `fit`), resumed while unfinished; 600 sources per run, spread over the `base` subcategories; the rest in later runs.
- Steps: select → fit → copy → fix → giveaway → media → sheets → review → research → sheets → review → record → audit → export → sync → validate (fix to record and audit only when the run adapted something).
  - *select*: approved `base` sources with English text (an `en` source's own, an `es` source's approved, current `en` translation; else "not copyable yet", picked up by a later run); a subcategory the map sends to `null` and `translatable: false` sources are dropped by rule without a call; judged sources are skipped, except the developer's keep flips without a copy.
  - *fit*: `prompts/fit.md` in calls of 50 (opus): `keep` / `adapt` (with an issue for the reviser) / `drop` (with a reason).
  - *copy*: a copy per keep and adapt (`authoring/tools/copies.py`: own id, `bundle: chinese-base`, `locale: en`, `copied_from`, the mapped subcategory, the source's media record; `batch: fit-<n>`). Keep → approved (a near-duplicate of a question already in `chinese-base` → `needs_work`); adapt → `needs_work` with "adapt for a Chinese family: <issue>", then the rework steps; ends approved or `needs_work`.
- Verdicts: `authoring/data/bundles/chinese-base/fit.json` (verdict, reason, note, run, `by`: fit, map, rule or developer, copy id); commit it with the run.
- First run (pilot): stop after it for the developer's look, then `qgen health ack fit-<n> "<note>"` (no gate: the next run isn't blocked, and batches.md lists the fit row).
- Report: `authoring/reports/fit-<n>.md` (judged, kept, adapted, dropped, by rule, not copyable, per `base` category and subcategory, drop reasons, needs work, cost). QC: `authoring/QC.md` "Fit runs".

## zh-Hant by conversion

`qgen batch --translate zh-Hant [--bundle chinese-base]` converts the approved zh-Hans translations into zh-Hant (`decision 762: zh-Hant translation path: its own translation run, or conversion from zh-Hans?`, answer 2). The conversion makes no LLM call and there is no `locale-zh-Hant.md`; the only prompt is the vocabulary pass `prompts/vocab-zh-Hant.md` (`decision 797: zh-Hant vocabulary pass prompt: approve the draft?`), which does call Claude.

- One command, no other arguments; `--dry-run` lists what it would convert. Needs `opencc` (dev shell).
- Steps: convert → vocab → export → validate. Exit codes as in step 3; the conversion takes seconds, the pass minutes. Commit the printed files (`questions.zh-Hant.json`, the pools, the exceptions list, the pass's report).
- Convert: OpenCC `s2twp` over question, answer, wrong answers, hints, description, fun fact, after the exceptions list `authoring/data/zh-hant-exceptions.json` (zh-Hans term → exact zh-Hant text, longest first; names, titles and one-to-many characters `s2twp` gets wrong; extended by the vocabulary pass and the native read).
- Rows: `batch: conv-zh-Hant`, `review: null`, `converted_from` (hash of the zh-Hans text and of the exceptions list). A changed zh-Hans text, a changed exceptions list or a changed English source converts again (an entry the vocabulary pass edited is overwritten then); a zh-Hans row no longer approved or current sets its zh-Hant row to `needs_work` (out of the pool); a rejected row stays.
- Vocabulary pass (`authoring/tools/vocab.py`, run `vocab-zh-Hant-<n>`, opus, 50 rows per call): reads each unread converted row (approved, no `vocab` key) next to its zh-Hans row and English source; fixes only Taiwan vocabulary, 「」 quotes, Taiwan titles and transliterations (`ok` / `fix` / `flag`); a `fix` that changes a count, a number or the answer's distinctness is asked again, after 3 tries the row stays as converted (`skip`, in the report). A `flag` (sensitivity, decision 757) sets the row to `needs_work`. Every row read gets `vocab: {run, on, verdict}`; it is not read again, and a changed exceptions list no longer re-converts it (a changed zh-Hans text or English source does, and the new row is unread again).
- The pass adds whole recurring terms (two characters or more, in the Simplified text, no conflict) to `zh-hant-exceptions.json`; rows without `vocab` convert with them next time.
- Pilot: the first run reads 50 rows, `--count N` overrides; the next run waits for `qgen health ack vocab-zh-Hant-1 "<note>"` and then reads all unread rows. An interrupted run resumes by the same command. Native read: `qgen spotcheck export --release zh-Hant --size 50` (decision 754, nothing waits for it).
- UI and category names are not touched (their own catalogs and `names.zh-Hant.json`).

## What the batch does (for reference)

The fixed rules are in `authoring/tools/qgen.py` (`cmd_batch`):

- **Name:** `batch-<n>`, one more than the highest so far. An unfinished batch is resumed instead.
- **Bundle:** `base` unless `--bundle` names another one (D-41). Every question of the batch is in that bundle.
- **Draft language (plan 148, decision 235):** `base` drafts English (`locale: "en"`, from batch-9 on), a regional bundle its region's language and variety, the first of its `languages` and its `voice` (`colombia`: Colombian Spanish; a British bundle British English); every step works on the question's own language. `base`'s questions up to batch-8 stay es-sourced.
- **Size (D-46):** half of the bundle's subcategories (rounded up), 18 draft slots each; for `base` (198 subcategories) 99 × 18 = 1782 draft slots per batch, a few hundred merged questions. Expect to hit Claude's usage limit and resume (step 3).
- **Pilot (plan 232):** a bundle's first draft run (no drafted source yet, copies don't count) is a pilot: 27 subcategories, one per category first, × 3 slots ≈ 50 approved; run.json `pilot`, same command.
- **Top-up (decision 831):** a bundle with `minimums` in `authoring/data/targets.json` (`chinese-base`) drafts, while any subcategory is short of them or a draft gap is open, only those: one slot per missing question, with the band as `difficulty_range`, then one per draft gap; run.json `top_up`, same command; `qgen report --bundle <id> --locale en` lists what is short. Once met, full runs again.
- **Subcategories:** the half with the fewest approved questions in that bundle, each weighted by its level's share of the gaps to `authoring/data/targets.json` (D-54; `base`: the draft gap over the four question locales, D-107; ties in the order of the bundle's categories file: `app/data/categories.json` for `base`, `app/data/bundles/<id>/categories.json` for another bundle, D-43). Keys are English slugs (decision 259), the same in every language; prompts and the report show names from `names.<locale>.json`.
- **Steps:** concepts → draft → english-keys (en batches) → rate → factcheck → revise → apply → rate → factcheck → merge → media → sheets → review → fix → research → media → sheets → review → record → audit → export → sync → batch-report → validate. Each skips work already done, so rerunning continues where it stopped.
- **English keys (decision 232):** an en batch's overlap checks (rate's candidates, merge's duplicates) see every source in another language through its en translation, else through `authoring/data/english-keys.json` (English answer + concept, `prompts/english-keys.md`); the step asks only new or changed sources. Commit the file with the batch.
- **Media-first steps (plan 203, `authoring/tools/media_first.py`):** *inventory* queues surveyed Commons files not yet triaged (ledger `work/media-first/files.jsonl`, seeds by yield, zero-yield seeds skipped); *probe* measures them (transcript, OCR, frames, loudness); *triage* (`prompts/media-triage.md`) picks the worthwhile ones, with subject, category and difficulty, and drops subjects `base` already has; *design* (`prompts/media-design.md`) writes the English question around the file, the answer coming from what is heard or seen; *giveaway* (no LLM) drops questions whose answer is in the transcript or on-screen text, after one redesign. The file stays the question's only media candidate: the review can't swap it, "media unfit" makes the question `needs_work`. `pd-music` and `pd-film` files record the work in `media.work` (decision 640).
- **Review:** one Claude call per question (`prompts/review.md`). It sees the question, the rater's notes, the fact check, related pool questions, and a contact sheet of the media candidates, and answers with a decision and a pick.
- **Fix (QG-22):** for every text problem it can fix (a giveaway hint, a wrong fact, a second defensible option), the review says how in `fix`; the `fix` step revises the question once, fact-checks changed facts again, and the review looks at it again. Only what can't be fixed stays `needs_work`.
- **Fixed rules on top of the review:** no adequate media after one new search (also when the image service failed with a 5xx or timeout: the slot is stored empty and the problem names the provider and error; a rate limit still stops the step and a rerun retries it), or a fact check that isn't confirmed, makes a question `needs_work`. Reviews are recorded as `reviewer: "llm"` with the model's id (D-33).
- **Translation runs (`--translate <locale>`, D-87):** run `tr-<locale>-<n>`; 300 approved sources of one bundle (`base`, or the `--bundle` named; the language's first run: a 50-question pilot) in any language but the target (en → `es`, `es-ES`, `de`; es → `en`, `de`, `es-ES`), stale translations first, then the bundle's demo list's untranslated ids (`base`, `chinese-base`), then the subcategories with the fewest approved translations. Steps: translate → rate → factcheck → merge → review → fix → review → record → audit → export → validate → batch-report; rating and fact check for the target's market (`es`: Latin America, `es-ES`: Spain). Translations go to `authoring/data/questions.<locale>.json`, the pool to `app/data/pool.json` (`es`) or `pool.<locale>.json`; a pack's translations go to `app/data/bundles/<id>/pool.<locale>.json` (decision 112). Questions that don't travel (wordplay, about the source language itself) get no translation; once the review confirms, they become `translatable: false`. A run failing a health threshold is reported and raised as a decision, never a stop (decision 414); the developer's `qgen health ack tr-<locale>-<n> "<note>"` records their look; and no spot check or QC follows a `tr-*` run (milestone 9). `qgen export` (the run's export step) re-subsets the zh fonts when a zh locale exports (`app/desktop/subset-fonts.mjs`, sources in `work/fonts-src/`); the zh runs' printed `git add` line includes `app/client/public/fonts/zh-*.woff2`; no node: printed as SKIPPED; a missing glyph is printed as FAILED and `npm run check` fails (decision 767).
- **Audit (plan 16):** after `record`, a second Claude call reads a seeded sample of 60 questions without seeing the review (`prompts/audit.md`). It never approves or rejects anything; its findings go into the report's "Audit" section.
