# batch-119

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (7): mega-projects, modern-tv-dramas, world-cups, swimming, space-race-and-astronauts, capital-cities, chinese-medicine-history
- Merged: 2 (q-28458…q-28459)
- Approved: 1
- Needs work: 1
- Dropped by the pipeline: 1
- Reviewed by: claude-opus-5-5
- Claude calls: 19, about $1.38 at list price; $1.38 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-117, batch-118; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-117 | batch-118 | batch-119 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 3 | 3 | 3 |
| skipped slots |  | 4 | 4 | 4 |
| dropped |  | 0 | 2 | 1 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | 66.7 % ✗ | 33.3 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 1 | 0 |
| dropped: overlap |  | 0 | 1 | 1 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 3 | 1 | 2 |
| approved |  | 3 | 1 | 1 |
| needs_work |  | 0 | 0 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 50.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 50.0 % ✗ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | no | 0 |
| media: recovered by research |  | 1 | no | 0 |
| media: no pick at record |  | 0 | no | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | n/a | no |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | 33.3 % ✗ | 33.3 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 20.0 % ✗ | 20.0 % ✗ | 40.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 2.00 ✗ | 1.00 ✓ | 0.50 ✓ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 33.3 % ✗ | 100.0 % ✗ | 50.0 % ✗ |
| values move |  | 3 | 1 | 2 |
| top stimulus |  | 100.0 % | 100.0 % | 50.0 % |
| values stimulus |  | 1 | 1 | 2 |
| top clue | ≤ 60.0 % | 33.3 % ✓ | 100.0 % ✗ | 100.0 % ✗ |
| values clue |  | 3 | 1 | 1 |
| top answer_kind | ≤ 40.0 % | 33.3 % ✓ | 100.0 % ✗ | 50.0 % ✗ |
| values answer_kind |  | 3 | 1 | 2 |
| top lens | ≤ 25.0 % | 33.3 % ✗ | 100.0 % ✗ | 50.0 % ✗ |
| values lens |  | 3 | 1 | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 0.0 % ✗ | 50.0 % ✓ |
| mean fun | ≥ 3.40 | 3.67 ✓ | 3.00 ✗ | 3.00 ✗ |
| cost $ |  | $1.54 | $1.14 | $1.28 |
| $ per approved | ≤ $0.35 | $0.51 ✗ | $1.14 ✗ | $1.28 ✗ |
| calls |  | 20 | 15 | 17 |
| calls per approved |  | 6.67 | 15.00 | 17.00 |
| wall time h |  | 0.10 | 0.08 | 0.07 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: none
- Mean |audit − final difficulty|: 0.5; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 1 of 2 (50 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.10

Major findings on approved questions:

None.

## Needs work

- **q-28459** (chinese-medicine-history) Emperor Huizong of Song, famous for painting birds and flowers, ordered the medical encyclopedia Shengji Zonglu (圣济总录). How many volumes (卷) does it have? → 200: Fact check: uncertain. The answer of 200 volumes, the Huizong commission, and about 20,000 prescriptions (about 100 per volume) are supported. The fun fact says the book was first printed under the Jin dynasty. I couldn't verify that in my searches. It is probably true, but the dates are loose. The book was completed in the Zhenghe era (1111-1117), so 'about ten years before 1127' is roughly right.

## Question axes

- move: count 1, identify 1
- stimulus: none 1, photo 1
- clue: direct 2
- answer_kind: group 1, number 1
- lens: educational_media 1, nature 1

## Dropped by the pipeline

- modern-tv-dramas-0: overlap like q-28302: I sold fish at the Old Factory Street (旧厂街) market. I read The Art of War (孙子兵法) and love to say “the bigger the storm, the pricier the fish” (fēng làng yuè dà, yú yuè guì; 风浪越大，鱼越贵). Who am I? → Gao Qiqiang (高启强): I'm a character from a 2023 hit drama. My line 风浪越大鱼越贵 (“the bigger the waves, the pricier the fish”) became a huge meme. Who am I? → Gao Qiqiang (高启强)
