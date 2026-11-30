# batch-113

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (9): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, calligraphy, crewed-spaceflight, chinese-sports-stars
- Merged: 1 (q-28447…q-28447)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 2
- Reviewed by: claude-opus-5-5
- Claude calls: 18, about $0.96 at list price; $0.96 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-111, batch-112; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-111 | batch-112 | batch-113 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 5 | 4 | 3 |
| skipped slots |  | 5 | 6 | 6 |
| dropped |  | 1 | 1 | 2 |
| drop rate | ≤ 20.0 % | 20.0 % ✓ | 25.0 % ✗ | 66.7 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 1 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 1 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 4 | 3 | 1 |
| approved |  | 4 | 3 | 1 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | 0 | no |
| media: recovered by research |  | 1 | 0 | no |
| media: no pick at record |  | 0 | 0 | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 20.0 % ✓ | 25.0 % ✗ | 33.3 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 50.0 % ✗ | 37.5 % ✗ | 14.3 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.25 ✓ | 2.00 ✗ | 0.00 ✓ |
| approved 11–15 |  | 4 | 2 | 1 |
| top move | ≤ 25.0 % | 75.0 % ✗ | 33.3 % ✗ | 100.0 % ✗ |
| values move |  | 2 | 3 | 1 |
| top stimulus |  | 75.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 2 | 1 | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 66.7 % ✗ | 100.0 % ✗ |
| values clue |  | 2 | 2 | 1 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | 33.3 % ✓ | 100.0 % ✗ |
| values answer_kind |  | 3 | 3 | 1 |
| top lens | ≤ 25.0 % | 25.0 % ✓ | 66.7 % ✗ | 100.0 % ✗ |
| values lens |  | 4 | 2 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 25.0 % ✓ | 0.0 % ✗ | 100.0 % ✗ |
| mean fun | ≥ 3.40 | 3.60 ✓ | 3.50 ✓ | 3.33 ✗ |
| cost $ |  | $1.89 | $1.60 | $0.89 |
| $ per approved | ≤ $0.35 | $0.47 ✗ | $0.53 ✗ | $0.89 ✗ |
| calls |  | 27 | 24 | 17 |
| calls per approved |  | 6.75 | 8.00 | 17.00 |
| wall time h |  | 0.11 | 0.09 | 0.07 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 1 of 1 (100 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.07

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: identify 1
- stimulus: detail 1
- clue: direct 1
- answer_kind: place 1
- lens: history 1

## Dropped by the pipeline

- modern-tv-dramas-0: overlap like q-28231: This star was born in Luoyang in 1997, races motorbikes and played Lan Wangji in The Untamed (陈情令). Who is he? → Wang Yibo (王一博): I wear a white forehead ribbon with cloud patterns and play the guqin. I rarely smile, and people respectfully call me Hanguang-jun (含光君). Who am I? → Lan Wangji (蓝忘机)
- chinese-sports-stars-0: hard fail: correct 2, unambiguous 5, no_giveaway 4, no_overlap 5: At Barcelona 1992, Zhuang Yong beat Jenny Thompson in an Olympic record time to win China's first Olympic swimming gold. In which event? → 100 m freestyle
