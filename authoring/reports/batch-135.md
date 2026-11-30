# batch-135

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (3): world-cups, swimming, space-race-and-astronauts
- Merged: 1 (q-28480…q-28480)
- Approved: 0
- Needs work: 1
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 8, about $0.48 at list price
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-133, batch-134; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-133 | batch-134 | batch-135 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 0 | 2 | 1 |
| skipped slots |  | 3 | 1 | 2 |
| dropped |  | 0 | 0 | 0 |
| drop rate | ≤ 20.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 0 | 2 | 1 |
| approved |  | 0 | 0 | 0 |
| needs_work |  | 0 | 2 | 1 |
| needs_work rate | ≤ 20.0 % | n/a | 100.0 % ✗ | 100.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | n/a | 50.0 % ✗ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | n/a | 0 | yes |
| media: recovered by research |  | n/a | 0 | yes |
| media: no pick at record |  | n/a | 0 | no |
| needs_work: difficulty | ≤ 10.0 % | n/a | 50.0 % ✗ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | n/a | 50.0 % ✗ | 100.0 % ✗ |
| needs_work: other | ≤ 10.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | no | no |
| overlap rate | ≤ 20.0 % | n/a | 0.0 % ✓ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 0.0 % ✗ | 66.7 % ✓ | 33.3 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | n/a | 1.00 ✓ | 0.00 ✓ |
| approved 11–15 |  | 0 | 0 | 0 |
| top move | ≤ 25.0 % | n/a | 50.0 % ✗ | 100.0 % ✗ |
| values move |  | n/a | 2 | 1 |
| top stimulus |  | n/a | 50.0 % | 100.0 % |
| values stimulus |  | n/a | 2 | 1 |
| top clue | ≤ 60.0 % | n/a | 50.0 % ✓ | 100.0 % ✗ |
| values clue |  | n/a | 2 | 1 |
| top answer_kind | ≤ 40.0 % | n/a | 100.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | n/a | 1 | 1 |
| top lens | ≤ 25.0 % | n/a | 50.0 % ✗ | 100.0 % ✗ |
| values lens |  | n/a | 2 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | n/a | 50.0 % ✓ | 100.0 % ✗ |
| mean fun | ≥ 3.40 | n/a | 2.50 ✗ | 3.00 ✗ |
| cost $ |  | $0.15 | $0.98 | $0.42 |
| $ per approved | ≤ $0.35 | n/a | n/a | n/a |
| calls |  | 3 | 14 | 7 |
| calls per approved |  | n/a | n/a | n/a |
| wall time h |  | 0.03 | 0.09 | 0.05 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 0
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: none
- Mean |audit − final difficulty|: 0.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 0 of 1 (0 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

- **q-28480** (space-race-and-astronauts) This Soviet heavy rocket first flew in 1965 and later launched modules for the Mir and International space stations. Who designed it? → Vladimir Chelomei: This is a purely Soviet space-history question with no Chinese angle. It breaks the chinese-base bundle rule, which asks for knowledge a Chinese family meets. It belongs in base, if anywhere, and should be moved there or dropped from this bundle.

## Question axes

- move: who 1
- stimulus: photo 1
- clue: direct 1
- answer_kind: person 1
- lens: popular_science 1

## Dropped by the pipeline

None.
