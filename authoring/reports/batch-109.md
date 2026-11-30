# batch-109

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (14): idiom-stories, mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, hundred-schools, calligraphy, ming-dynasty, crewed-spaceflight, chinese-sports-stars, board-and-tile-games, chinese-medicine-history
- Merged: 3 (q-28431…q-28433)
- Approved: 3
- Needs work: 0
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 29, about $1.74 at list price; $0.58 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-107, batch-108; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-107 | batch-108 | batch-109 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 14 | 9 | 4 |
| skipped slots |  | 11 | 11 | 11 |
| dropped |  | 5 | 2 | 1 |
| drop rate | ≤ 20.0 % | 35.7 % ✗ | 22.2 % ✗ | 25.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 1 | 0 | 0 |
| dropped: overlap |  | 4 | 2 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 9 | 7 | 3 |
| approved |  | 8 | 6 | 3 |
| needs_work |  | 1 | 1 | 0 |
| needs_work rate | ≤ 20.0 % | 11.1 % ✓ | 14.3 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 14.3 % ✗ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 1 | 1 |
| media: recovered by research |  | 0 | 1 | 1 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 11.1 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | n/a |
| overlap rate | ≤ 20.0 % | 28.6 % ✗ | 22.2 % ✗ | 25.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 42.9 % ✗ | 18.2 % ✗ | 20.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.50 ✓ | 0.50 ✓ | 0.50 ✓ |
| approved 11–15 |  | 5 | 2 | 2 |
| top move | ≤ 25.0 % | 33.3 % ✗ | 28.6 % ✗ | 33.3 % ✗ |
| values move |  | 6 | 6 | 3 |
| top stimulus |  | 77.8 % | 100.0 % | 100.0 % |
| values stimulus |  | 3 | 1 | 1 |
| top clue | ≤ 60.0 % | 44.4 % ✓ | 42.9 % ✓ | 33.3 % ✓ |
| values clue |  | 3 | 4 | 3 |
| top answer_kind | ≤ 40.0 % | 33.3 % ✓ | 28.6 % ✓ | 33.3 % ✓ |
| values answer_kind |  | 5 | 5 | 3 |
| top lens | ≤ 25.0 % | 22.2 % ✓ | 28.6 % ✗ | 33.3 % ✗ |
| values lens |  | 6 | 6 | 3 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 22.2 % ✓ | 0.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.21 ✗ | 3.33 ✗ | 3.00 ✗ |
| cost $ |  | $4.83 | $3.35 | $1.57 |
| $ per approved | ≤ $0.35 | $0.60 ✗ | $0.56 ✗ | $0.52 ✗ |
| calls |  | 58 | 43 | 26 |
| calls per approved |  | 7.25 | 7.17 | 8.67 |
| wall time h |  | 0.19 | 0.20 | 0.08 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 3 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: fact 1 (0 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 3 (0 %)
- Audit/review agreement (both accept or both not): 3 of 3 (100 %)
- Sample: 3 audited of 3; 3 Claude calls, about $0.17

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: origin 1, sequence 1, who 1
- stimulus: none 3
- clue: direct 1, riddle 1, scenario 1
- answer_kind: person 1, place 1, time 1
- lens: everyday 1, language 1, pop_culture 1

## Dropped by the pipeline

- idiom-stories-0: overlap like q-28023: The words in the middle of this Chinese chess board recall the war between Xiang Yu (项羽) and which rival? → Liu Bang (刘邦): On a Chinese chess board, the “Chu River” (楚河) side stands for Xiang Yu. Which rival does the “Han border” (汉界) side stand for? → Liu Bang
