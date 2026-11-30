# batch-137

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (3): world-cups, swimming, space-race-and-astronauts
- Merged: 2 (q-28482…q-28483)
- Approved: 2
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 14, about $0.95 at list price; $0.48 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-135, batch-136; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-135 | batch-136 | batch-137 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 1 | 3 |
| skipped slots |  | 2 | 2 | 0 |
| dropped |  | 0 | 0 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 33.3 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 1 | 2 |
| approved |  | 0 | 1 | 2 |
| needs_work |  | 1 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 100.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | yes | no | 0 |
| media: recovered by research |  | yes | no | 0 |
| media: no pick at record |  | no | no | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 100.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | n/a | n/a |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 33.3 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 33.3 % ✗ | 33.3 % ✗ | 66.7 % ✓ |
| max final−target gap 11–15 | ≤ 1.50 | 0.00 ✓ | 6.00 ✗ | 2.00 ✗ |
| approved 11–15 |  | 0 | 0 | 2 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✗ |
| values move |  | 1 | 1 | 2 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✓ |
| values clue |  | 1 | 1 | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✗ |
| values answer_kind |  | 1 | 1 | 2 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 1 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 100.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 3.00 ✗ | 2.67 ✗ |
| cost $ |  | $0.42 | $0.52 | $0.86 |
| $ per approved | ≤ $0.35 | n/a | $0.52 ✗ | $0.43 ✗ |
| calls |  | 7 | 9 | 12 |
| calls per approved |  | n/a | 9.00 | 6.00 |
| wall time h |  | 0.05 | 0.07 | 0.09 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 2 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 1.5; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 2 of 2 (100 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.09

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: estimate 1, name_concept 1
- stimulus: none 2
- clue: direct 1, three_facts 1
- answer_kind: number 1, thing 1
- lens: history 2

## Dropped by the pipeline

- space-race-and-astronauts-0: overlap like q-28383: Vladimír Remek of Czechoslovakia flew in 1978, Pham Tuan of Vietnam became the first Asian in space in 1980, and India's Rakesh Sharma flew in 1984. Which Soviet programme flew them? → Interkosmos: You're looking at a 1980 stamp for the first Asian in space, who flew on the Soviet Soyuz 37. Who was he? → Pham Tuan
