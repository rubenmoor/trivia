# batch-110

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (12): idiom-stories, mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, hundred-schools, calligraphy, ming-dynasty, crewed-spaceflight, chinese-sports-stars, chinese-medicine-history
- Merged: 6 (q-28434…q-28439)
- Approved: 6
- Needs work: 0
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 38, about $2.69 at list price; $0.45 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-108, batch-109; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-108 | batch-109 | batch-110 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 9 | 4 | 6 |
| skipped slots |  | 11 | 11 | 7 |
| dropped |  | 2 | 1 | 0 |
| drop rate | ≤ 20.0 % | 22.2 % ✗ | 25.0 % ✗ | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 2 | 1 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 7 | 3 | 6 |
| approved |  | 6 | 3 | 6 |
| needs_work |  | 1 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 14.3 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 14.3 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | 1 | 0 |
| media: recovered by research |  | 1 | 1 | 0 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | n/a | n/a |
| overlap rate | ≤ 20.0 % | 22.2 % ✗ | 25.0 % ✗ | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 18.2 % ✗ | 20.0 % ✗ | 44.4 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.50 ✓ | 0.50 ✓ | 3.00 ✗ |
| approved 11–15 |  | 2 | 2 | 3 |
| top move | ≤ 25.0 % | 28.6 % ✗ | 33.3 % ✗ | 33.3 % ✗ |
| values move |  | 6 | 3 | 5 |
| top stimulus |  | 100.0 % | 100.0 % | 66.7 % |
| values stimulus |  | 1 | 1 | 3 |
| top clue | ≤ 60.0 % | 42.9 % ✓ | 33.3 % ✓ | 50.0 % ✓ |
| values clue |  | 4 | 3 | 3 |
| top answer_kind | ≤ 40.0 % | 28.6 % ✓ | 33.3 % ✓ | 33.3 % ✓ |
| values answer_kind |  | 5 | 3 | 4 |
| top lens | ≤ 25.0 % | 28.6 % ✗ | 33.3 % ✗ | 33.3 % ✗ |
| values lens |  | 6 | 3 | 5 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 33.3 % ✓ |
| mean fun | ≥ 3.40 | 3.33 ✗ | 3.00 ✗ | 3.33 ✗ |
| cost $ |  | $3.35 | $1.57 | $2.38 |
| $ per approved | ≤ $0.35 | $0.56 ✗ | $0.52 ✗ | $0.40 ✗ |
| calls |  | 43 | 26 | 32 |
| calls per approved |  | 7.17 | 8.67 | 5.33 |
| wall time h |  | 0.20 | 0.09 | 0.13 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 6 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: none
- Mean |audit − final difficulty|: 0.7; ≥ 3 on 0 of 6 (0 %)
- Audit/review agreement (both accept or both not): 6 of 6 (100 %)
- Sample: 6 audited of 6; 6 Claude calls, about $0.32

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: count 2, identify 1, origin 1, when 1, word_meaning 1
- stimulus: detail 1, none 4, photo 1
- clue: direct 3, scenario 1, three_facts 2
- answer_kind: number 2, place 2, time 1, word 1
- lens: educational_media 1, language 2, nature 1, pop_culture 1, school 1

## Dropped by the pipeline

None.
