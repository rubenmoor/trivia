# batch-117

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (7): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, crewed-spaceflight
- Merged: 3 (q-28454…q-28456)
- Approved: 3
- Needs work: 0
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 23, about $1.70 at list price; $0.57 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-115, batch-116; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-115 | batch-116 | batch-117 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 3 | 4 | 3 |
| skipped slots |  | 5 | 4 | 4 |
| dropped |  | 0 | 2 | 0 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 50.0 % ✗ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 1 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 1 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 3 | 2 | 3 |
| approved |  | 2 | 2 | 3 |
| needs_work |  | 1 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 33.3 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | 0 | 1 |
| media: recovered by research |  | 1 | 0 | 1 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 33.3 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | n/a | n/a |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 25.0 % ✗ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 33.3 % ✗ | 16.7 % ✗ | 20.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.50 ✓ | 0.00 ✓ | 2.00 ✗ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 66.7 % ✗ | 50.0 % ✗ | 33.3 % ✗ |
| values move |  | 2 | 2 | 3 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 66.7 % ✗ | 50.0 % ✓ | 33.3 % ✓ |
| values clue |  | 2 | 2 | 3 |
| top answer_kind | ≤ 40.0 % | 66.7 % ✗ | 50.0 % ✗ | 33.3 % ✓ |
| values answer_kind |  | 2 | 2 | 3 |
| top lens | ≤ 25.0 % | 33.3 % ✗ | 50.0 % ✗ | 33.3 % ✗ |
| values lens |  | 3 | 2 | 3 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.33 ✗ | 3.25 ✗ | 3.67 ✓ |
| cost $ |  | $1.40 | $1.36 | $1.54 |
| $ per approved | ≤ $0.35 | $0.70 ✗ | $0.68 ✗ | $0.51 ✗ |
| calls |  | 19 | 18 | 20 |
| calls per approved |  | 9.50 | 9.00 | 6.67 |
| wall time h |  | 0.08 | 0.08 | 0.10 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 3 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 0.3; ≥ 3 on 0 of 3 (0 %)
- Audit/review agreement (both accept or both not): 3 of 3 (100 %)
- Sample: 3 audited of 3; 3 Claude calls, about $0.16

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: record 1, when 1, who 1
- stimulus: none 3
- clue: direct 1, riddle 1, three_facts 1
- answer_kind: person 1, time 1, word 1
- lens: language 1, school 1, science_news 1

## Dropped by the pipeline

None.
