# batch-120

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (7): mythical-creatures, mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, famous-scientists
- Merged: 2 (q-28460…q-28461)
- Approved: 1
- Needs work: 1
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 16, about $1.10 at list price; $1.10 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-118, batch-119; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-118 | batch-119 | batch-120 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 3 | 3 | 2 |
| skipped slots |  | 4 | 4 | 5 |
| dropped |  | 2 | 1 | 0 |
| drop rate | ≤ 20.0 % | 66.7 % ✗ | 33.3 % ✗ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 1 | 0 | 0 |
| dropped: overlap |  | 1 | 1 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 2 | 2 |
| approved |  | 1 | 1 | 1 |
| needs_work |  | 0 | 1 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 50.0 % ✗ | 50.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 50.0 % ✗ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 50.0 % ✗ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | 0 | 0 |
| media: recovered by research |  | no | 0 | 0 |
| media: no pick at record |  | no | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | no | no |
| overlap rate | ≤ 20.0 % | 33.3 % ✗ | 33.3 % ✗ | 50.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 20.0 % ✗ | 40.0 % ✗ | 20.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 0.50 ✓ | 1.00 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| values move |  | 1 | 2 | 2 |
| top stimulus |  | 100.0 % | 50.0 % | 100.0 % |
| values stimulus |  | 1 | 2 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 100.0 % ✗ | 50.0 % ✓ |
| values clue |  | 1 | 1 | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| values answer_kind |  | 1 | 2 | 2 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 50.0 % ✗ | 50.0 % ✗ |
| values lens |  | 1 | 2 | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 50.0 % ✓ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 3.00 ✗ | 4.00 ✓ |
| cost $ |  | $1.14 | $1.28 | $0.99 |
| $ per approved | ≤ $0.35 | $1.14 ✗ | $1.28 ✗ | $0.99 ✗ |
| calls |  | 15 | 17 | 14 |
| calls per approved |  | 15.00 | 17.00 | 14.00 |
| wall time h |  | 0.08 | 0.08 | 0.06 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 1 of 1 (100 %)
- Problems by kind: overlap 1 (1 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 2 of 2 (100 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.11

Major findings on approved questions:

None.

## Needs work

- **q-28461** (modern-tv-dramas) I live in the sitcom iPartment (爱情公寓), Hu Yifei loves to tease me, and I always say “好男人就是我” (“The good man is me”). Who am I? → Zeng Xiaoxian (曾小贤): This overlaps the approved q-27745, which says “Zeng Xiaoxian, Hu Yifei's “good man” neighbour, hosts a late-night show”. That text links the name Zeng Xiaoxian to both of this question's main clues: the “good man” catchphrase and Hu Yifei. A player who has seen q-27745 already knows the answer here. Drop this question, or rebuild it around a different iPartment fact.

## Question axes

- move: cause_effect 1, who 1
- stimulus: none 2
- clue: riddle 1, three_facts 1
- answer_kind: person 1, word 1
- lens: language 1, university 1

## Dropped by the pipeline

None.
