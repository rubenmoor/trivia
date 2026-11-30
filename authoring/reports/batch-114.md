# batch-114

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (8): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, crewed-spaceflight, chinese-sports-stars
- Merged: 1 (q-28448…q-28448)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 13, about $0.63 at list price; $0.63 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-112, batch-113; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-112 | batch-113 | batch-114 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 4 | 3 | 2 |
| skipped slots |  | 6 | 6 | 6 |
| dropped |  | 1 | 2 | 1 |
| drop rate | ≤ 20.0 % | 25.0 % ✗ | 66.7 % ✗ | 50.0 % ✗ |
| dropped: hard fail correct |  | 0 | 1 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 1 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 3 | 1 | 1 |
| approved |  | 3 | 1 | 1 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | no | no |
| media: recovered by research |  | 0 | no | no |
| media: no pick at record |  | 0 | no | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 25.0 % ✗ | 33.3 % ✗ | 50.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 37.5 % ✗ | 14.3 % ✗ | 16.7 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 2.00 ✗ | 0.00 ✓ | 1.00 ✓ |
| approved 11–15 |  | 2 | 1 | 1 |
| top move | ≤ 25.0 % | 33.3 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values move |  | 3 | 1 | 1 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 66.7 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values clue |  | 2 | 1 | 1 |
| top answer_kind | ≤ 40.0 % | 33.3 % ✓ | 100.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | 3 | 1 | 1 |
| top lens | ≤ 25.0 % | 66.7 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 2 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 100.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.50 ✓ | 3.33 ✗ | 3.00 ✗ |
| cost $ |  | $1.60 | $0.89 | $0.58 |
| $ per approved | ≤ $0.35 | $0.53 ✗ | $0.89 ✗ | $0.58 ✗ |
| calls |  | 24 | 17 | 12 |
| calls per approved |  | 8.00 | 17.00 | 12.00 |
| wall time h |  | 0.09 | 0.07 | 0.05 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: giveaway 1 (0 major)
- Mean |audit − final difficulty|: 2.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 1 of 1 (100 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: count 1
- stimulus: none 1
- clue: direct 1
- answer_kind: number 1
- lens: pop_culture 1

## Dropped by the pipeline

- modern-tv-dramas-0: overlap like q-28419: You're watching Zhao Liying (赵丽颖) fly on a sword as Hua Qiangu (花千骨) in The Journey of Flower. In which decade did this drama first air? → The 2010s: I was born with a scent that draws demons. My master is Bai Zihua (白子画), and the last character of my name means “bone”. Who am I? → Hua Qiangu (花千骨)
