# batch-111

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (10): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, hundred-schools, ming-dynasty, crewed-spaceflight, chinese-sports-stars, chinese-medicine-history
- Merged: 4 (q-28440…q-28443)
- Approved: 4
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 31, about $2.25 at list price; $0.56 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-109, batch-110; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-109 | batch-110 | batch-111 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 4 | 6 | 5 |
| skipped slots |  | 11 | 7 | 5 |
| dropped |  | 1 | 0 | 1 |
| drop rate | ≤ 20.0 % | 25.0 % ✗ | 0.0 % ✓ | 20.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 0 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 3 | 6 | 4 |
| approved |  | 3 | 6 | 4 |
| needs_work |  | 0 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | 0 | 1 |
| media: recovered by research |  | 1 | 0 | 1 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | n/a |
| overlap rate | ≤ 20.0 % | 25.0 % ✗ | 0.0 % ✓ | 20.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 20.0 % ✗ | 44.4 % ✗ | 50.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.50 ✓ | 3.00 ✗ | 1.25 ✓ |
| approved 11–15 |  | 2 | 3 | 4 |
| top move | ≤ 25.0 % | 33.3 % ✗ | 33.3 % ✗ | 75.0 % ✗ |
| values move |  | 3 | 5 | 2 |
| top stimulus |  | 100.0 % | 66.7 % | 75.0 % |
| values stimulus |  | 1 | 3 | 2 |
| top clue | ≤ 60.0 % | 33.3 % ✓ | 50.0 % ✓ | 50.0 % ✓ |
| values clue |  | 3 | 3 | 2 |
| top answer_kind | ≤ 40.0 % | 33.3 % ✓ | 33.3 % ✓ | 50.0 % ✗ |
| values answer_kind |  | 3 | 4 | 3 |
| top lens | ≤ 25.0 % | 33.3 % ✗ | 33.3 % ✗ | 25.0 % ✓ |
| values lens |  | 3 | 5 | 4 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 33.3 % ✓ | 25.0 % ✓ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 3.33 ✗ | 3.60 ✓ |
| cost $ |  | $1.57 | $2.38 | $1.89 |
| $ per approved | ≤ $0.35 | $0.52 ✗ | $0.40 ✗ | $0.47 ✗ |
| calls |  | 26 | 32 | 27 |
| calls per approved |  | 8.67 | 5.33 | 6.75 |
| wall time h |  | 0.09 | 0.14 | 0.10 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 4 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: fact 1 (0 major)
- Mean |audit − final difficulty|: 1.5; ≥ 3 on 0 of 4 (0 %)
- Audit/review agreement (both accept or both not): 4 of 4 (100 %)
- Sample: 4 audited of 4; 4 Claude calls, about $0.36

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: count 1, identify 3
- stimulus: detail 1, none 3
- clue: direct 2, three_facts 2
- answer_kind: number 1, place 2, thing 1
- lens: educational_media 1, everyday 1, history 1, pop_culture 1

## Dropped by the pipeline

- modern-tv-dramas-0: overlap like q-27741: In Eternal Love (三生三世十里桃花), Crown Prince Ye Hua (夜华) falls for the mortal Su Su, who is really Bai Qian. What is his true form? → A black dragon: I lost my memory and lived as a mortal girl called Su Su (素素). Long before that, I dressed as a boy named Si Yin (司音) to study under Mo Yuan. Who am I? → Bai Qian (白浅)
