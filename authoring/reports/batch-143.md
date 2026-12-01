# batch-143

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (2): hundred-schools, water-margin
- Merged: 2 (q-28487…q-28488)
- Approved: 2
- Needs work: 0
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 13, about $1.66 at list price; $0.83 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-141, batch-142; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-141 | batch-142 | batch-143 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 0 | 2 |
| skipped slots |  | 1 | 2 | 0 |
| dropped |  | 0 | 0 | 0 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 0 | 2 |
| approved |  | 1 | 0 | 2 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| media: no pick in review 1 |  | no | n/a | 1 |
| media: recovered by research |  | no | n/a | 1 |
| media: no pick at record |  | no | n/a | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 50.0 % ✗ | 0.0 % ✗ | 100.0 % ✓ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | n/a | 0.50 ✓ |
| approved 11–15 |  | 1 | 0 | 2 |
| top move | ≤ 25.0 % | 100.0 % ✗ | n/a | 50.0 % ✗ |
| values move |  | 1 | n/a | 2 |
| top stimulus |  | 100.0 % | n/a | 100.0 % |
| values stimulus |  | 1 | n/a | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | n/a | 50.0 % ✓ |
| values clue |  | 1 | n/a | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | n/a | 100.0 % ✗ |
| values answer_kind |  | 1 | n/a | 1 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | n/a | 50.0 % ✗ |
| values lens |  | 1 | n/a | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | n/a | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | n/a | 3.50 ✓ |
| cost $ |  | $0.32 | $0.11 | $1.40 |
| $ per approved | ≤ $0.35 | $0.32 ✓ | n/a | $0.70 ✗ |
| calls |  | 5 | 2 | 11 |
| calls per approved |  | 5.00 | n/a | 5.50 |
| wall time h |  | 0.05 | 0.03 | 0.07 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail, acked | ✗ fail, acked | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 2 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 1.5; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 2 of 2 (100 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.26

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: cause_effect 1, word_meaning 1
- stimulus: none 2
- clue: completion 1, three_facts 1
- answer_kind: word 2
- lens: educational_media 1, language 1

## Dropped by the pipeline

None.
