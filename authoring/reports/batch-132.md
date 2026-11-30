# batch-132

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (3): world-cups, swimming, space-race-and-astronauts
- Merged: 1 (q-28477…q-28477)
- Approved: 0
- Needs work: 1
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 7, about $0.44 at list price
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-130, batch-131; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-130 | batch-131 | batch-132 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 2 | 2 | 1 |
| skipped slots |  | 2 | 1 | 2 |
| dropped |  | 0 | 0 | 0 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 2 | 2 | 1 |
| approved |  | 1 | 1 | 0 |
| needs_work |  | 1 | 1 | 1 |
| needs_work rate | ≤ 20.0 % | 50.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 0 | no |
| media: recovered by research |  | 0 | 0 | no |
| media: no pick at record |  | 0 | 0 | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 50.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | no |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 50.0 % ✗ | 66.7 % ✓ | 33.3 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.00 ✓ | 2.50 ✗ | 0.00 ✓ |
| approved 11–15 |  | 1 | 1 | 0 |
| top move | ≤ 25.0 % | 50.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| values move |  | 2 | 2 | 1 |
| top stimulus |  | 100.0 % | 50.0 % | 100.0 % |
| values stimulus |  | 1 | 2 | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 50.0 % ✓ | 100.0 % ✗ |
| values clue |  | 2 | 2 | 1 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | 2 | 2 | 1 |
| top lens | ≤ 25.0 % | 50.0 % ✗ | 50.0 % ✗ | 100.0 % ✗ |
| values lens |  | 2 | 2 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 50.0 % ✓ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 2.00 ✗ | 3.00 ✗ | 3.00 ✗ |
| cost $ |  | $0.86 | $0.93 | $0.39 |
| $ per approved | ≤ $0.35 | $0.86 ✗ | $0.93 ✗ | n/a |
| calls |  | 12 | 13 | 6 |
| calls per approved |  | 12.00 | 13.00 | n/a |
| wall time h |  | 0.07 | 0.08 | 0.05 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 0
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: difficulty 1 (0 major)
- Mean |audit − final difficulty|: 3.0; ≥ 3 on 1 of 1 (100 %)
- Audit/review agreement (both accept or both not): 0 of 1 (0 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

- **q-28477** (world-cups) Japan's biggest stadium by seats hosted the 2002 World Cup final and the 2019 Rugby World Cup final. Which stadium is it? → International Stadium Yokohama: Wrong bundle: this is a world-football fact about a Japanese stadium with no link to China, so it isn't China-centred and belongs in `base`, not `chinese-base`. The facts are fine. Consider moving it to `base`: drop the bundle voice's characters in hint 3, and re-rate it nearer 13.

## Question axes

- move: record 1
- stimulus: none 1
- clue: three_facts 1
- answer_kind: place 1
- lens: history 1

## Dropped by the pipeline

None.
