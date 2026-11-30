# batch-138

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (2): swimming, space-race-and-astronauts
- Merged: 1 (q-28484…q-28484)
- Approved: 0
- Needs work: 1
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 8, about $0.60 at list price
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-136, batch-137; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-136 | batch-137 | batch-138 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 3 | 2 |
| skipped slots |  | 2 | 0 | 0 |
| dropped |  | 0 | 1 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 33.3 % ✗ | 50.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 1 |
| dropped: hard fail unambiguous |  | 0 | 0 | 1 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 1 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 2 | 1 |
| approved |  | 1 | 2 | 0 |
| needs_work |  | 0 | 0 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 100.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | 0 | no |
| media: recovered by research |  | no | 0 | no |
| media: no pick at record |  | no | 0 | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 100.0 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | no |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 33.3 % ✗ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 33.3 % ✗ | 66.7 % ✓ | 50.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 6.00 ✗ | 2.00 ✗ | 0.00 ✓ |
| approved 11–15 |  | 0 | 2 | 0 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| values move |  | 1 | 2 | 1 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 50.0 % ✓ | 100.0 % ✗ |
| values clue |  | 1 | 2 | 1 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | 1 | 2 | 1 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 1 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 2.67 ✗ | 3.50 ✓ |
| cost $ |  | $0.52 | $0.86 | $0.56 |
| $ per approved | ≤ $0.35 | $0.52 ✗ | $0.43 ✗ | n/a |
| calls |  | 9 | 12 | 7 |
| calls per approved |  | 9.00 | 6.00 | n/a |
| wall time h |  | 0.07 | 0.09 | 0.06 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 0
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: none
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 0 of 1 (0 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

- **q-28484** (space-race-and-astronauts) You look down at the whole Earth from orbit and suddenly see no borders, only one fragile planet. Who named this feeling the “overview effect” in 1987? → Frank White: The question doesn't fit the chinese-base bundle. It asks about an American writer who coined an English term, so nothing about it is China-centred, and Chinese families wouldn't know it from school or daily life. It belongs in `base`, or it should be replaced with a question with a Chinese angle, for example a phrase from Yang Liwei or another Chinese astronaut.

## Question axes

- move: origin 1
- stimulus: none 1
- clue: scenario 1
- answer_kind: person 1
- lens: body_senses 1

## Dropped by the pipeline

- swimming-0: hard fail: correct 3, unambiguous 3, no_giveaway 5, no_overlap 5: It was first brought in for backstroke after the 1988 Seoul Olympics. It now also covers freestyle and butterfly, and lane-rope floats mark it. Which rule is it? → The 15 m underwater rule
