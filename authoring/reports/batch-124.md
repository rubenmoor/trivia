# batch-124

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (5): mega-projects, world-cups, swimming, space-race-and-astronauts, capital-cities
- Merged: 1 (q-28467…q-28467)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 12, about $0.71 at list price; $0.71 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-122, batch-123; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-122 | batch-123 | batch-124 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 2 | 3 | 1 |
| skipped slots |  | 4 | 2 | 4 |
| dropped |  | 1 | 2 | 0 |
| drop rate | ≤ 20.0 % | 50.0 % ✗ | 66.7 % ✗ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 2 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 1 | 1 |
| approved |  | 1 | 1 | 1 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | no | no |
| media: recovered by research |  | no | no | no |
| media: no pick at record |  | no | no | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 50.0 % ✗ | 66.7 % ✗ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 20.0 % ✗ | 25.0 % ✗ | 0.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.00 ✓ | 4.00 ✗ | n/a |
| approved 11–15 |  | 1 | 1 | 0 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values move |  | 1 | 1 | 1 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values clue |  | 1 | 1 | 1 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | 1 | 1 | 1 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 1 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 100.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 2.50 ✗ | 2.67 ✗ | 4.00 ✓ |
| cost $ |  | $0.67 | $1.16 | $0.67 |
| $ per approved | ≤ $0.35 | $0.67 ✗ | $1.16 ✗ | $0.67 ✗ |
| calls |  | 10 | 16 | 11 |
| calls per approved |  | 10.00 | 16.00 | 11.00 |
| wall time h |  | 0.06 | 0.08 | 0.05 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 0.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 1 of 1 (100 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: record 1
- stimulus: none 1
- clue: three_facts 1
- answer_kind: word 1
- lens: school 1

## Dropped by the pipeline

None.
