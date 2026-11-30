# batch-128

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (4): world-cups, swimming, space-race-and-astronauts, ming-dynasty
- Merged: 1 (q-28471…q-28471)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 13, about $0.88 at list price; $0.88 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-126, batch-127; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-126 | batch-127 | batch-128 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 2 | 2 |
| skipped slots |  | 3 | 2 | 2 |
| dropped |  | 1 | 1 | 1 |
| drop rate | ≤ 20.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 1 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 1 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 0 | 1 | 1 |
| approved |  | 0 | 0 | 1 |
| needs_work |  | 0 | 1 | 0 |
| needs_work rate | ≤ 20.0 % | n/a | 100.0 % ✗ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | n/a | yes | no |
| media: recovered by research |  | n/a | yes | no |
| media: no pick at record |  | n/a | no | no |
| needs_work: difficulty | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | n/a | 100.0 % ✗ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | no | n/a |
| overlap rate | ≤ 20.0 % | 100.0 % ✗ | 50.0 % ✗ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 0.0 % ✗ | 25.0 % ✗ | 25.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | n/a | 1.00 ✓ | 1.00 ✓ |
| approved 11–15 |  | 0 | 0 | 1 |
| top move | ≤ 25.0 % | n/a | 100.0 % ✗ | 100.0 % ✗ |
| values move |  | n/a | 1 | 1 |
| top stimulus |  | n/a | 100.0 % | 100.0 % |
| values stimulus |  | n/a | 1 | 1 |
| top clue | ≤ 60.0 % | n/a | 100.0 % ✗ | 100.0 % ✗ |
| values clue |  | n/a | 1 | 1 |
| top answer_kind | ≤ 40.0 % | n/a | 100.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | n/a | 1 | 1 |
| top lens | ≤ 25.0 % | n/a | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | n/a | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | n/a | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 3.00 ✗ | 3.00 ✗ |
| cost $ |  | $0.35 | $0.77 | $0.83 |
| $ per approved | ≤ $0.35 | n/a | n/a | $0.83 ✗ |
| calls |  | 6 | 11 | 12 |
| calls per approved |  | n/a | n/a | 12.00 |
| wall time h |  | 0.04 | 0.12 | 0.06 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 1 of 1 (100 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: estimate 1
- stimulus: none 1
- clue: direct 1
- answer_kind: number 1
- lens: history 1

## Dropped by the pipeline

- space-race-and-astronauts-0: hard fail: correct 2, unambiguous 5, no_giveaway 4, no_overlap 5: You sleep through one night and wake up about a day later: Gherman Titov did that on Vostok 2 in August 1961. How many times did he circle Earth? → 17
