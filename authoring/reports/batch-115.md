# batch-115

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (8): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, ming-dynasty, crewed-spaceflight
- Merged: 3 (q-28449…q-28451)
- Approved: 2
- Needs work: 1
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 22, about $1.55 at list price; $0.78 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-113, batch-114; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-113 | batch-114 | batch-115 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 3 | 2 | 3 |
| skipped slots |  | 6 | 6 | 5 |
| dropped |  | 2 | 1 | 0 |
| drop rate | ≤ 20.0 % | 66.7 % ✗ | 50.0 % ✗ | 0.0 % ✓ |
| dropped: hard fail correct |  | 1 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 1 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 1 | 3 |
| approved |  | 1 | 1 | 2 |
| needs_work |  | 0 | 0 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 33.3 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | no | 1 |
| media: recovered by research |  | no | no | 1 |
| media: no pick at record |  | no | no | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 33.3 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | no |
| overlap rate | ≤ 20.0 % | 33.3 % ✗ | 50.0 % ✗ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 14.3 % ✗ | 16.7 % ✗ | 33.3 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.00 ✓ | 1.00 ✓ | 0.50 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 66.7 % ✗ |
| values move |  | 1 | 1 | 2 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 100.0 % ✗ | 66.7 % ✗ |
| values clue |  | 1 | 1 | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 100.0 % ✗ | 66.7 % ✗ |
| values answer_kind |  | 1 | 1 | 2 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 33.3 % ✗ |
| values lens |  | 1 | 1 | 3 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 100.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.33 ✗ | 3.00 ✗ | 3.33 ✗ |
| cost $ |  | $0.89 | $0.58 | $1.40 |
| $ per approved | ≤ $0.35 | $0.89 ✗ | $0.58 ✗ | $0.70 ✗ |
| calls |  | 17 | 12 | 19 |
| calls per approved |  | 17.00 | 12.00 | 9.50 |
| wall time h |  | 0.07 | 0.06 | 0.08 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 2 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: none
- Mean |audit − final difficulty|: 0.7; ≥ 3 on 0 of 3 (0 %)
- Audit/review agreement (both accept or both not): 2 of 3 (67 %)
- Sample: 3 audited of 3; 3 Claude calls, about $0.16

Major findings on approved questions:

None.

## Needs work

- **q-28451** (space-race-and-astronauts) The Soviet N1 Moon rocket failed all four of its launches and was dropped in the 1970s. Which giant Soviet rocket was built next? → Energia: Bundle misfit: this is pure Soviet space history with no Chinese angle, so it breaks the chinese-base rule, which wants China-centred knowledge a Chinese family meets at home or at school. It could only be moved to base, where it would be a very dry difficulty-15 item. Hint 3 also leans on what the Russian name means.

## Question axes

- move: sequence 2, who 1
- stimulus: none 3
- clue: direct 2, riddle 1
- answer_kind: person 1, thing 2
- lens: history 1, language 1, popular_science 1

## Dropped by the pipeline

None.
