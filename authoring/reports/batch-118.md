# batch-118

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (7): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, chinese-sports-stars
- Merged: 1 (q-28457…q-28457)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 2
- Reviewed by: claude-opus-5-5
- Claude calls: 16, about $1.19 at list price; $1.19 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-116, batch-117; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-116 | batch-117 | batch-118 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 4 | 3 | 3 |
| skipped slots |  | 4 | 4 | 4 |
| dropped |  | 2 | 0 | 2 |
| drop rate | ≤ 20.0 % | 50.0 % ✗ | 0.0 % ✓ | 66.7 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 1 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 1 |
| dropped: overlap |  | 1 | 0 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 2 | 3 | 1 |
| approved |  | 2 | 3 | 1 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 1 | no |
| media: recovered by research |  | 0 | 1 | no |
| media: no pick at record |  | 0 | 0 | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 25.0 % ✗ | 0.0 % ✓ | 33.3 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 16.7 % ✗ | 20.0 % ✗ | 20.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.00 ✓ | 2.00 ✗ | 1.00 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 50.0 % ✗ | 33.3 % ✗ | 100.0 % ✗ |
| values move |  | 2 | 3 | 1 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 33.3 % ✓ | 100.0 % ✗ |
| values clue |  | 2 | 3 | 1 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | 33.3 % ✓ | 100.0 % ✗ |
| values answer_kind |  | 2 | 3 | 1 |
| top lens | ≤ 25.0 % | 50.0 % ✗ | 33.3 % ✗ | 100.0 % ✗ |
| values lens |  | 2 | 3 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.25 ✗ | 3.67 ✓ | 3.00 ✗ |
| cost $ |  | $1.36 | $1.54 | $1.14 |
| $ per approved | ≤ $0.35 | $0.68 ✗ | $0.51 ✗ | $1.14 ✗ |
| calls |  | 18 | 20 | 15 |
| calls per approved |  | 9.00 | 6.67 | 15.00 |
| wall time h |  | 0.08 | 0.10 | 0.08 |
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
- lens: history 1

## Dropped by the pipeline

- mega-projects-0: overlap like q-0637: Completa: un barco «rompehielos» sirve para… → Abrir camino en mares congelados: Ships like this one carry Chinese scientists to Antarctica. What kind of ship is it? → An icebreaker
- modern-tv-dramas-0: hard fail: correct 4, unambiguous 4, no_giveaway 3, no_overlap 5: Which famous line did Gao Qiqiang (高启强) first say in the 2023 hit crime drama The Knockout (狂飙)? → 风浪越大鱼越贵 (fēng làng yuè dà yú yuè guì, “the bigger the waves, the pricier the fish”)
