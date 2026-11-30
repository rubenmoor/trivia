# batch-125

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (5): mega-projects, world-cups, swimming, space-race-and-astronauts, capital-cities
- Merged: 2 (q-28468…q-28469)
- Approved: 2
- Needs work: 0
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 18, about $0.97 at list price; $0.48 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-123, batch-124; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-123 | batch-124 | batch-125 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 3 | 1 | 2 |
| skipped slots |  | 2 | 4 | 3 |
| dropped |  | 2 | 0 | 0 |
| drop rate | ≤ 20.0 % | 66.7 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 2 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 1 | 2 |
| approved |  | 1 | 1 | 2 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | no | 0 |
| media: recovered by research |  | no | no | 0 |
| media: no pick at record |  | no | no | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 66.7 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 25.0 % ✗ | 0.0 % ✗ | 25.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 4.00 ✗ | n/a | 2.00 ✗ |
| approved 11–15 |  | 1 | 0 | 1 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✗ |
| values move |  | 1 | 1 | 2 |
| top stimulus |  | 100.0 % | 100.0 % | 50.0 % |
| values stimulus |  | 1 | 1 | 2 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✓ |
| values clue |  | 1 | 1 | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✗ |
| values answer_kind |  | 1 | 1 | 2 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 1 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 50.0 % ✓ |
| mean fun | ≥ 3.40 | 2.67 ✗ | 4.00 ✓ | 3.50 ✓ |
| cost $ |  | $1.16 | $0.67 | $0.86 |
| $ per approved | ≤ $0.35 | $1.16 ✗ | $0.67 ✗ | $0.43 ✗ |
| calls |  | 16 | 11 | 16 |
| calls per approved |  | 16.00 | 11.00 | 8.00 |
| wall time h |  | 0.08 | 0.06 | 0.06 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 2 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: media 1 (0 major)
- Mean |audit − final difficulty|: 0.5; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 2 of 2 (100 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.11

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: identify 1, record 1
- stimulus: none 1, photo 1
- clue: direct 1, three_facts 1
- answer_kind: group 1, place 1
- lens: history 2

## Dropped by the pipeline

None.
