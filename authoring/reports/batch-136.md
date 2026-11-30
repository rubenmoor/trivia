# batch-136

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (3): world-cups, swimming, space-race-and-astronauts
- Merged: 1 (q-28481…q-28481)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 10, about $0.58 at list price; $0.58 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-134, batch-135; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-134 | batch-135 | batch-136 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 2 | 1 | 1 |
| skipped slots |  | 1 | 2 | 2 |
| dropped |  | 0 | 0 | 0 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 2 | 1 | 1 |
| approved |  | 0 | 0 | 1 |
| needs_work |  | 2 | 1 | 0 |
| needs_work rate | ≤ 20.0 % | 100.0 % ✗ | 100.0 % ✗ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 50.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | yes | no |
| media: recovered by research |  | 0 | yes | no |
| media: no pick at record |  | 0 | no | no |
| needs_work: difficulty | ≤ 10.0 % | 50.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 50.0 % ✗ | 100.0 % ✗ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | n/a |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 66.7 % ✓ | 33.3 % ✗ | 33.3 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 0.00 ✓ | 6.00 ✗ |
| approved 11–15 |  | 0 | 0 | 0 |
| top move | ≤ 25.0 % | 50.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values move |  | 2 | 1 | 1 |
| top stimulus |  | 50.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 2 | 1 | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 100.0 % ✗ | 100.0 % ✗ |
| values clue |  | 2 | 1 | 1 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | 1 | 1 | 1 |
| top lens | ≤ 25.0 % | 50.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 2 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 50.0 % ✓ | 100.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 2.50 ✗ | 3.00 ✗ | 3.00 ✗ |
| cost $ |  | $0.98 | $0.42 | $0.52 |
| $ per approved | ≤ $0.35 | n/a | n/a | $0.52 ✗ |
| calls |  | 14 | 7 | 9 |
| calls per approved |  | n/a | n/a | 9.00 |
| wall time h |  | 0.09 | 0.05 | 0.05 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: style 1 (0 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 1 of 1 (100 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: when 1
- stimulus: none 1
- clue: scenario 1
- answer_kind: time 1
- lens: school 1

## Dropped by the pipeline

None.
