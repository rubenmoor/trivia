# batch-121

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (7): mega-projects, song-ci, modern-tv-dramas, world-cups, swimming, toys, space-race-and-astronauts
- Merged: 3 (q-28462…q-28464)
- Approved: 2
- Needs work: 1
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 21, about $1.52 at list price; $0.76 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-119, batch-120; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-119 | batch-120 | batch-121 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 3 | 2 | 4 |
| skipped slots |  | 4 | 5 | 3 |
| dropped |  | 1 | 0 | 1 |
| drop rate | ≤ 20.0 % | 33.3 % ✗ | 0.0 % ✓ | 25.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 0 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 2 | 2 | 3 |
| approved |  | 1 | 1 | 2 |
| needs_work |  | 1 | 1 | 1 |
| needs_work rate | ≤ 20.0 % | 50.0 % ✗ | 50.0 % ✗ | 33.3 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 50.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 50.0 % ✗ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 0 | 0 |
| media: recovered by research |  | 0 | 0 | 0 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 33.3 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | no |
| overlap rate | ≤ 20.0 % | 33.3 % ✗ | 50.0 % ✗ | 25.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 40.0 % ✗ | 20.0 % ✗ | 40.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.50 ✓ | 1.00 ✓ | 1.00 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 50.0 % ✗ | 50.0 % ✗ | 33.3 % ✗ |
| values move |  | 2 | 2 | 3 |
| top stimulus |  | 50.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 2 | 1 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 50.0 % ✓ | 33.3 % ✓ |
| values clue |  | 1 | 2 | 3 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | 50.0 % ✗ | 33.3 % ✓ |
| values answer_kind |  | 2 | 2 | 3 |
| top lens | ≤ 25.0 % | 50.0 % ✗ | 50.0 % ✗ | 66.7 % ✗ |
| values lens |  | 2 | 2 | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 50.0 % ✓ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 4.00 ✓ | 3.25 ✗ |
| cost $ |  | $1.28 | $0.99 | $1.34 |
| $ per approved | ≤ $0.35 | $1.28 ✗ | $0.99 ✗ | $0.67 ✗ |
| calls |  | 17 | 14 | 18 |
| calls per approved |  | 17.00 | 14.00 | 9.00 |
| wall time h |  | 0.08 | 0.06 | 0.07 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 2 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: style 1 (0 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 3 (0 %)
- Audit/review agreement (both accept or both not): 2 of 3 (67 %)
- Sample: 3 audited of 3; 3 Claude calls, about $0.18

Major findings on approved questions:

None.

## Needs work

- **q-28464** (space-race-and-astronauts) You're watching a Soyuz crew lift off from Baikonur on a rocket descended from the Soviet R-7 Semyorka. In which year did the first R-7 launch? → 1957: This is a Soviet rocket fact with no link to China. Under the bundle rule it belongs in `base`, not `chinese-base`, so it should be moved or dropped rather than revised here. If it moves to base, also cut the “You're watching a Soyuz crew lift off from Baikonur…” opening. It isn't a clue, and it makes the question long. A shorter version: “Soyuz rockets are descended from the Soviet R-7. In which year did the first R-7 launch?”

## Question axes

- move: odd_one_out 1, purpose 1, when 1
- stimulus: none 3
- clue: direct 1, scenario 1, three_facts 1
- answer_kind: person 1, time 1, word 1
- lens: language 1, school 2

## Dropped by the pipeline

- mega-projects-0: overlap like q-26013: It began in 1978, is planned to run until 2050, and is nicknamed the “Green Great Wall” against wind and sand. What is it? → Three-North Shelterbelt (三北防护林): Since 1978, China has planted huge numbers of trees like these in the Three-North Shelterbelt (三北防护林) to stop desert sand. What kind of trees are they? → Poplar trees
