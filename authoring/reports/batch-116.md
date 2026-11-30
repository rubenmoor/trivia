# batch-116

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (8): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, ming-dynasty, crewed-spaceflight
- Merged: 2 (q-28452…q-28453)
- Approved: 2
- Needs work: 0
- Dropped by the pipeline: 2
- Reviewed by: claude-opus-5-5
- Claude calls: 20, about $1.48 at list price; $0.74 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-114, batch-115; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-114 | batch-115 | batch-116 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 2 | 3 | 4 |
| skipped slots |  | 6 | 5 | 4 |
| dropped |  | 1 | 0 | 2 |
| drop rate | ≤ 20.0 % | 50.0 % ✗ | 0.0 % ✓ | 50.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 1 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 0 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 3 | 2 |
| approved |  | 1 | 2 | 2 |
| needs_work |  | 0 | 1 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 33.3 % ✗ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | no | 1 | 0 |
| media: recovered by research |  | no | 1 | 0 |
| media: no pick at record |  | no | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 33.3 % ✗ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | no | n/a |
| overlap rate | ≤ 20.0 % | 50.0 % ✗ | 0.0 % ✓ | 25.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 16.7 % ✗ | 33.3 % ✗ | 16.7 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 0.50 ✓ | 0.00 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 100.0 % ✗ | 66.7 % ✗ | 50.0 % ✗ |
| values move |  | 1 | 2 | 2 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | 66.7 % ✗ | 50.0 % ✓ |
| values clue |  | 1 | 2 | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | 66.7 % ✗ | 50.0 % ✗ |
| values answer_kind |  | 1 | 2 | 2 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | 33.3 % ✗ | 50.0 % ✗ |
| values lens |  | 1 | 3 | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 3.33 ✗ | 3.25 ✗ |
| cost $ |  | $0.58 | $1.40 | $1.36 |
| $ per approved | ≤ $0.35 | $0.58 ✗ | $0.70 ✗ | $0.68 ✗ |
| calls |  | 12 | 19 | 18 |
| calls per approved |  | 12.00 | 9.50 | 9.00 |
| wall time h |  | 0.06 | 0.08 | 0.07 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 2 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: giveaway 1 (0 major)
- Mean |audit − final difficulty|: 0.5; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 2 of 2 (100 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.12

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: record 1, when 1
- stimulus: none 2
- clue: direct 1, three_facts 1
- answer_kind: time 1, word 1
- lens: school 1, science_news 1

## Dropped by the pipeline

- ming-dynasty-0: overlap like q-25905: People call me the “ancestor of a hundred operas” (百戏之祖). In 2001 UNESCO honoured me, and my name comes from a town near Suzhou. What am I? → Kunqu (昆曲): Kunqu (昆曲), called the “ancestor of a hundred operas” (百戏之祖), is China's oldest living opera form. Which Ming musician refined its singing? → Wei Liangfu (魏良辅)
- modern-tv-dramas-0: hard fail: correct 4, unambiguous 3, no_giveaway 5, no_overlap 5: I live in the palace. In dramas I don't say 我 (wǒ) for “I”, I say 本宫 (běn gōng). Who am I? → An imperial consort (妃子)
