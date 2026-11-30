# batch-123

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (5): mega-projects, world-cups, swimming, giant-panda, space-race-and-astronauts
- Merged: 1 (q-28466…q-28466)
- Approved: 1
- Needs work: 0
- Dropped by the pipeline: 2
- Reviewed by: claude-opus-5-5
- Claude calls: 17, about $1.22 at list price; $1.22 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-121, batch-122; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-121 | batch-122 | batch-123 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 4 | 2 | 3 |
| skipped slots |  | 3 | 4 | 2 |
| dropped |  | 1 | 1 | 2 |
| drop rate | ≤ 20.0 % | 25.0 % ✗ | 50.0 % ✗ | 66.7 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 1 | 1 | 2 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 3 | 1 | 1 |
| approved |  | 2 | 1 | 1 |
| needs_work |  | 1 | 0 | 0 |
| needs_work rate | ≤ 20.0 % | 33.3 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | no | no |
| media: recovered by research |  | 0 | no | no |
| media: no pick at record |  | 0 | no | no |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 33.3 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | n/a | n/a |
| overlap rate | ≤ 20.0 % | 25.0 % ✗ | 50.0 % ✗ | 66.7 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 40.0 % ✗ | 20.0 % ✗ | 25.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 0.00 ✓ | 4.00 ✗ |
| approved 11–15 |  | 1 | 1 | 1 |
| top move | ≤ 25.0 % | 33.3 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values move |  | 3 | 1 | 1 |
| top stimulus |  | 100.0 % | 100.0 % | 100.0 % |
| values stimulus |  | 1 | 1 | 1 |
| top clue | ≤ 60.0 % | 33.3 % ✓ | 100.0 % ✗ | 100.0 % ✗ |
| values clue |  | 3 | 1 | 1 |
| top answer_kind | ≤ 40.0 % | 33.3 % ✓ | 100.0 % ✗ | 100.0 % ✗ |
| values answer_kind |  | 3 | 1 | 1 |
| top lens | ≤ 25.0 % | 66.7 % ✗ | 100.0 % ✗ | 100.0 % ✗ |
| values lens |  | 2 | 1 | 1 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 100.0 % ✗ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.25 ✗ | 2.50 ✗ | 2.67 ✗ |
| cost $ |  | $1.34 | $0.67 | $1.16 |
| $ per approved | ≤ $0.35 | $0.67 ✗ | $0.67 ✗ | $1.16 ✗ |
| calls |  | 18 | 10 | 16 |
| calls per approved |  | 9.00 | 10.00 | 16.00 |
| wall time h |  | 0.07 | 0.06 | 0.08 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 1 of 1 (100 %)
- Major among review needs work: 0 of 0
- Problems by kind: giveaway 1 (1 major), difficulty 1 (1 major)
- Mean |audit − final difficulty|: 5.0; ≥ 3 on 1 of 1 (100 %)
- Audit/review agreement (both accept or both not): 0 of 1 (0 %)
- Sample: 1 audited of 1; 1 Claude calls, about $0.06

Major findings on approved questions:

- **q-28466**: giveaway, difficulty — The facts hold up: Shenzhou 5 flew on 15 October 2003, the cabin suit weighed about 10 kg, and it was based on the Sokol suit, which Soyuz crews have worn since 1973. The problem is that the question text gives the answer away: "inside the capsule" on a real flight rules out the spacewalk suit, Shenzhou 5 never went to the Moon, and a g-suit "for centrifuge training" isn't worn in flight, so the right option is the only one left. A young teen could work that out, so it plays at about 6, not 11. (http://127.0.0.1:8001/review/q-28466)

## Needs work

None.

## Question axes

- move: purpose 1
- stimulus: none 1
- clue: three_facts 1
- answer_kind: group 1
- lens: body_senses 1

## Dropped by the pipeline

- giant-panda-0: overlap like q-27695: Biologist Hu Jinchu (胡锦矗), called the father of panda research, set up the Wuyipeng (五一棚) field station in 1978. In which nature reserve? → Wolong: You're at Wuyipeng (五一棚) camp in Wolong, where American biologist George Schaller and Hu Jinchu tracked wild pandas with WWF. When did they start? → 1980
- mega-projects-0: overlap like q-26588: My name, 天河一号, means “Milky Way No. 1”. In November 2010, my upgraded version in Tianjin topped the world ranking of my kind. What am I? → A supercomputer: They fill whole halls, need huge cooling systems, and are the fastest computers in the world. What are they called? → Supercomputers
