# batch-127

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (4): world-cups, swimming, space-race-and-astronauts, hong-kong-cinema
- Merged: 1 (q-28470…q-28470)
- Approved: 0
- Needs work: 1
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 12, about $0.82 at list price
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-125, batch-126; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-125 | batch-126 | batch-127 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 2 | 1 | 2 |
| skipped slots |  | 3 | 3 | 2 |
| dropped |  | 0 | 1 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 100.0 % ✗ | 50.0 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 1 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 2 | 0 | 1 |
| approved |  | 2 | 0 | 0 |
| needs_work |  | 0 | 0 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | n/a | 100.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | n/a | yes |
| media: recovered by research |  | 0 | n/a | yes |
| media: no pick at record |  | 0 | n/a | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | n/a | 100.0 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | no |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 100.0 % ✗ | 50.0 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 25.0 % ✗ | 0.0 % ✗ | 25.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 2.00 ✗ | n/a | 1.00 ✓ |
| approved 11–15 |  | 1 | 0 | 0 |
| top move | ≤ 25.0 % | 50.0 % ✗ | n/a | 100.0 % ✗ |
| values move |  | 2 | n/a | 1 |
| top stimulus |  | 50.0 % | n/a | 100.0 % |
| values stimulus |  | 2 | n/a | 1 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | n/a | 100.0 % ✗ |
| values clue |  | 2 | n/a | 1 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | n/a | 100.0 % ✗ |
| values answer_kind |  | 2 | n/a | 1 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | n/a | 100.0 % ✗ |
| values lens |  | 1 | n/a | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 50.0 % ✓ | n/a | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.50 ✓ | 3.00 ✗ | 3.00 ✗ |
| cost $ |  | $0.86 | $0.35 | $0.77 |
| $ per approved | ≤ $0.35 | $0.43 ✗ | n/a | n/a |
| calls |  | 16 | 6 | 11 |
| calls per approved |  | 8.00 | n/a | n/a |
| wall time h |  | 0.07 | 0.04 | 0.12 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 0
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: none
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 1 (0 %)
- Audit/review agreement (both accept or both not): 0 of 1 (0 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.05

Major findings on approved questions:

None.

## Needs work

- **q-28470** (space-race-and-astronauts) The Soviet spacecraft Voskhod 1 flew on 12 October 1964. How many cosmonauts were on board? → 3: This is in the chinese-base bundle, but it is a purely Soviet space-history fact with no link to China. The bundle rule puts well-known facts about other countries in base, and a Chinese family has no special reason to know Voskhod 1's crew size. Only hint 3 mentions Shenzhou. Move it to base, or replace it with a question about China's own spaceflight (for example Shenzhou crews).

## Question axes

- move: count 1
- stimulus: none 1
- clue: scenario 1
- answer_kind: number 1
- lens: pop_culture 1

## Dropped by the pipeline

- hong-kong-cinema-0: overlap like q-28408: In 1970, which film producer left Shaw Brothers' Movietown (邵氏影城) to found Golden Harvest (嘉禾), the studio that went on to make Bruce Lee's films? → Raymond Chow (邹文怀): Cathay's MP&GI (电懋) was Shaw Brothers' great rival. When Cathay stopped making films around 1970, whose new company took over its Hammer Hill studio? → Raymond Chow (邹文怀)
