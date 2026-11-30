# batch-126

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (4): world-cups, swimming, space-race-and-astronauts, chinese-cinema
- Merged: 0
- Approved: 0
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: -
- Claude calls: 6, about $0.35 at list price
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-124, batch-125; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-124 | batch-125 | batch-126 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 2 | 1 |
| skipped slots |  | 4 | 3 | 3 |
| dropped |  | 0 | 0 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 100.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 2 | 0 |
| approved |  | 1 | 2 | 0 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| media: no pick in review 1 |  | no | 0 | n/a |
| media: recovered by research |  | no | 0 | n/a |
| media: no pick at record |  | no | 0 | n/a |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | n/a |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 100.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 0.0 % ✗ | 25.0 % ✗ | 0.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | n/a | 2.00 ✗ | n/a |
| approved 11–15 |  | 0 | 1 | 0 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 50.0 % ✗ | n/a |
| values move |  | 1 | 2 | n/a |
| top stimulus |  | 100.0 % | 50.0 % | n/a |
| values stimulus |  | 1 | 2 | n/a |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 50.0 % ✓ | n/a |
| values clue |  | 1 | 2 | n/a |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 50.0 % ✗ | n/a |
| values answer_kind |  | 1 | 2 | n/a |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | n/a |
| values lens |  | 1 | 1 | n/a |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 50.0 % ✓ | n/a |
| mean fun | ≥ 3.40 | 4.00 ✓ | 3.50 ✓ | 3.00 ✗ |
| cost $ |  | $0.67 | $0.86 | $0.35 |
| $ per approved | ≤ $0.35 | $0.67 ✗ | $0.43 ✗ | n/a |
| calls |  | 11 | 16 | 6 |
| calls per approved |  | 11.00 | 8.00 | n/a |
| wall time h |  | 0.06 | 0.07 | 0.04 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Needs work

None.

## Question axes

- move: 
- stimulus: 
- clue: 
- answer_kind: 
- lens: 

## Dropped by the pipeline

- chinese-cinema-0: overlap like q-2965: The famous Woodstock music festival took place on a farm in New York State. In which year? → 1969: In 2009 I filmed Taking Woodstock, a true story of a shy young man who brings a huge 1969 music festival to his parents' motel in New York State. Who am I? → Ang Lee (李安)
