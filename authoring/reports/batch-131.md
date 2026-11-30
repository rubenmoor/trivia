# batch-131

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (3): world-cups, swimming, space-race-and-astronauts
- Merged: 2 (q-28475…q-28476)
- Approved: 1
- Needs work: 1
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 15, about $1.03 at list price; $1.03 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-129, batch-130; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-129 | batch-130 | batch-131 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 2 | 2 |
| skipped slots |  | 3 | 2 | 1 |
| dropped |  | 0 | 0 | 0 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 2 | 2 |
| approved |  | 1 | 1 | 1 |
| needs_work |  | 0 | 1 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 50.0 % ✗ | 50.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | 0 | 0 |
| media: recovered by research |  | no | 0 | 0 |
| media: no pick at record |  | no | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 50.0 % ✗ | 50.0 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | no | no |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 25.0 % ✗ | 50.0 % ✗ | 66.7 % ✓ |
| max final−target gap 11–15 | ≤ 1.50 | 5.00 ✗ | 0.00 ✓ | 2.50 ✗ |
| approved 11–15 |  | 0 | 1 | 1 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| values move |  | 1 | 2 | 2 |
| top stimulus |  | 100.0 % | 100.0 % | 50.0 % |
| values stimulus |  | 1 | 1 | 2 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 50.0 % ✓ | 50.0 % ✓ |
| values clue |  | 1 | 2 | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| values answer_kind |  | 1 | 2 | 2 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| values lens |  | 1 | 2 | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 50.0 % ✓ |
| mean fun | ≥ 3.40 | 4.00 ✓ | 2.00 ✗ | 3.00 ✗ |
| cost $ |  | $0.56 | $0.86 | $0.93 |
| $ per approved | ≤ $0.35 | $0.56 ✗ | $0.86 ✗ | $0.93 ✗ |
| calls |  | 10 | 12 | 13 |
| calls per approved |  | 10.00 | 12.00 | 13.00 |
| wall time h |  | 0.06 | 0.07 | 0.07 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: fact 1 (0 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 1 of 2 (50 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.10

Major findings on approved questions:

None.

## Needs work

- **q-28476** (space-race-and-astronauts) This giant Soviet Moon rocket was the last big project of a famous chief designer who died in 1966, before it ever flew. Who was he? → Sergei Korolev: This question is about Soviet space history and has no Chinese angle. The chinese-base bundle needs China-centred knowledge, so this belongs in base, not chinese-base (the rater noted the same). Also, the fun fact says the 30 engines sat "in a ring", but there were two rings (24 outer, 6 inner).

## Question axes

- move: record 1, who 1
- stimulus: none 1, photo 1
- clue: direct 1, three_facts 1
- answer_kind: person 1, place 1
- lens: history 1, popular_science 1

## Dropped by the pipeline

None.
