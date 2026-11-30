# batch-112

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (10): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, hundred-schools, crewed-spaceflight, chinese-sports-stars, chinese-medicine-history
- Merged: 3 (q-28444…q-28446)
- Approved: 3
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 27, about $1.77 at list price; $0.59 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-110, batch-111; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-110 | batch-111 | batch-112 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 6 | 5 | 4 |
| skipped slots |  | 7 | 5 | 6 |
| dropped |  | 0 | 1 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 20.0 % ✓ | 25.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 1 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 6 | 4 | 3 |
| approved |  | 6 | 4 | 3 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 1 | 0 |
| media: recovered by research |  | 0 | 1 | 0 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 20.0 % ✓ | 25.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 44.4 % ✗ | 50.0 % ✗ | 37.5 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 3.00 ✗ | 1.25 ✓ | 2.00 ✗ |
| approved 11–15 |  | 3 | 4 | 2 |
| top move | ≤ 25.0 % | 33.3 % ✗ | 75.0 % ✗ | 33.3 % ✗ |
| values move |  | 5 | 2 | 3 |
| top stimulus |  | 66.7 % | 75.0 % | 100.0 % |
| values stimulus |  | 3 | 2 | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 50.0 % ✓ | 66.7 % ✗ |
| values clue |  | 3 | 2 | 2 |
| top answer_kind | ≤ 40.0 % | 33.3 % ✓ | 50.0 % ✗ | 33.3 % ✓ |
| values answer_kind |  | 4 | 3 | 3 |
| top lens | ≤ 25.0 % | 33.3 % ✗ | 25.0 % ✓ | 66.7 % ✗ |
| values lens |  | 5 | 4 | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 33.3 % ✓ | 25.0 % ✓ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.33 ✗ | 3.60 ✓ | 3.50 ✓ |
| cost $ |  | $2.38 | $1.89 | $1.60 |
| $ per approved | ≤ $0.35 | $0.40 ✗ | $0.47 ✗ | $0.53 ✗ |
| calls |  | 32 | 27 | 24 |
| calls per approved |  | 5.33 | 6.75 | 8.00 |
| wall time h |  | 0.14 | 0.11 | 0.09 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 3 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: difficulty 1 (0 major)
- Mean |audit − final difficulty|: 2.3; ≥ 3 on 1 of 3 (33 %)
- Audit/review agreement (both accept or both not): 3 of 3 (100 %)
- Sample: 3 audited of 3; 3 Claude calls, about $0.17

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: made_of 1, record 1, who 1
- stimulus: none 3
- clue: riddle 1, three_facts 2
- answer_kind: person 1, thing 1, word 1
- lens: nature 1, pop_culture 2

## Dropped by the pipeline

- modern-tv-dramas-0: overlap like q-26308: The Untamed (陈情令) comes from a web novel by Mo Xiang Tong Xiu, whose hero Wei Wuxian is raised from the dead. Which novel is it? → 魔道祖师 (Mó Dào Zǔshī, “Grandmaster of Demonic Cultivation”): I play a black flute, I love spicy food and Emperor's Smile (天子笑) wine, and people fear me as the Yiling Patriarch (夷陵老祖). Who am I? → Wei Wuxian (魏无羡)
