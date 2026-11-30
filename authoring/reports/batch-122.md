# batch-122

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (6): mega-projects, world-cups, swimming, three-kingdoms-to-sui, silk-road-and-voyages, space-race-and-astronauts
- Merged: 1 (q-28465…q-28465)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 11, about $0.73 at list price; $0.73 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-120, batch-121; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-120 | batch-121 | batch-122 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 2 | 4 | 2 |
| skipped slots |  | 5 | 3 | 4 |
| dropped |  | 0 | 1 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 25.0 % ✗ | 50.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 1 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 2 | 3 | 1 |
| approved |  | 1 | 2 | 1 |
| needs_work |  | 1 | 1 | 0 |
| needs_work rate | ≤ 20.0 % | 50.0 % ✗ | 33.3 % ✗ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 50.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 0 | no |
| media: recovered by research |  | 0 | 0 | no |
| media: no pick at record |  | 0 | 0 | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 33.3 % ✗ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | n/a |
| overlap rate | ≤ 20.0 % | 50.0 % ✗ | 25.0 % ✗ | 50.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 20.0 % ✗ | 40.0 % ✗ | 20.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 1.00 ✓ | 0.00 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 50.0 % ✗ | 33.3 % ✗ | 100.0 % ✗ |
| values move |  | 2 | 3 | 1 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 33.3 % ✓ | 100.0 % ✗ |
| values clue |  | 2 | 3 | 1 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | 33.3 % ✓ | 100.0 % ✗ |
| values answer_kind |  | 2 | 3 | 1 |
| top lens | ≤ 25.0 % | 50.0 % ✗ | 66.7 % ✗ | 100.0 % ✗ |
| values lens |  | 2 | 2 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 100.0 % ✗ |
| mean fun | ≥ 3.40 | 4.00 ✓ | 3.25 ✗ | 2.50 ✗ |
| cost $ |  | $0.99 | $1.34 | $0.67 |
| $ per approved | ≤ $0.35 | $0.99 ✗ | $0.67 ✗ | $0.67 ✗ |
| calls |  | 14 | 18 | 10 |
| calls per approved |  | 14.00 | 9.00 | 10.00 |
| wall time h |  | 0.06 | 0.07 | 0.05 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: giveaway 1 (0 major), media 1 (0 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 1 of 1 (100 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.06

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: origin 1
- stimulus: photo 1
- clue: direct 1
- answer_kind: place 1
- lens: pop_culture 1

## Dropped by the pipeline

- silk-road-and-voyages-0: overlap like q-28293: The Japanese monk Ennin (圆仁) came to Tang China in 838 and studied on Mount Wutai. In 845 he was made to give up his robes and leave. What caused this? → Emperor Wuzong's purge of Buddhism: Which of these monks wrote a famous record of his travels but never reached India? → Ennin (圆仁)
