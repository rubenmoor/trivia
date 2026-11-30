# batch-108

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (19): climate-and-regions, late-qing-and-republic, idiom-stories, mega-projects, modern-tv-dramas, world-cups, swimming, guinness-world-records, silk-road-and-voyages, space-race-and-astronauts, capital-cities, hundred-schools, water-margin, calligraphy, ming-dynasty, crewed-spaceflight, chinese-sports-stars, chinese-medicine-history, famous-scientists
- Merged: 7 (q-28424…q-28430)
- Approved: 6
- Needs work: 1
- Dropped by the pipeline: 2
- Reviewed by: claude-opus-5-5
- Claude calls: 50, about $3.72 at list price; $0.62 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-106, batch-107; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-106 | batch-107 | batch-108 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 18 | 14 | 9 |
| skipped slots |  | 10 | 11 | 11 |
| dropped |  | 7 | 5 | 2 |
| drop rate | ≤ 20.0 % | 38.9 % ✗ | 35.7 % ✗ | 22.2 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 3 | 1 | 0 |
| dropped: overlap |  | 4 | 4 | 2 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 11 | 9 | 7 |
| approved |  | 11 | 8 | 6 |
| needs_work |  | 0 | 1 | 1 |
| needs_work rate | ≤ 20.0 % | 0.0 % ✓ | 11.1 % ✓ | 14.3 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 14.3 % ✗ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | 0 | 1 |
| media: recovered by research |  | 1 | 0 | 1 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 11.1 % ✗ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | n/a | no | no |
| overlap rate | ≤ 20.0 % | 22.2 % ✗ | 28.6 % ✗ | 22.2 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 35.7 % ✗ | 42.9 % ✗ | 18.2 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 2.40 ✗ | 0.50 ✓ | 0.50 ✓ |
| approved 11–15 |  | 4 | 5 | 2 |
| top move | ≤ 25.0 % | 18.2 % ✓ | 33.3 % ✗ | 28.6 % ✗ |
| values move |  | 10 | 6 | 6 |
| top stimulus |  | 72.7 % | 77.8 % | 100.0 % |
| values stimulus |  | 2 | 3 | 1 |
| top clue | ≤ 60.0 % | 63.6 % ✗ | 44.4 % ✓ | 42.9 % ✓ |
| values clue |  | 4 | 3 | 4 |
| top answer_kind | ≤ 40.0 % | 27.3 % ✓ | 33.3 % ✓ | 28.6 % ✓ |
| values answer_kind |  | 6 | 5 | 5 |
| top lens | ≤ 25.0 % | 18.2 % ✓ | 22.2 % ✓ | 28.6 % ✗ |
| values lens |  | 6 | 6 | 6 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 27.3 % ✓ | 22.2 % ✓ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.50 ✓ | 3.21 ✗ | 3.33 ✗ |
| cost $ |  | $5.32 | $4.83 | $3.35 |
| $ per approved | ≤ $0.35 | $0.48 ✗ | $0.60 ✗ | $0.56 ✗ |
| calls |  | 65 | 58 | 43 |
| calls per approved |  | 5.91 | 7.25 | 7.17 |
| wall time h |  | 0.22 | 0.19 | 0.20 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 6 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: giveaway 2 (0 major)
- Mean |audit − final difficulty|: 1.1; ≥ 3 on 0 of 7 (0 %)
- Audit/review agreement (both accept or both not): 6 of 7 (86 %)
- Sample: 7 audited of 7; 7 Claude calls, about $0.37

Major findings on approved questions:

None.

## Needs work

- **q-28428** (hundred-schools) You lift one foot and put it down: that's one 跬 (kuǐ), as in 不积跬步，无以至千里. How many 跬 made one 步 (bù)? → 2: Hint 2 gives the answer away. The question already says one foot is one 跬, so “an ancient 步 counted the movement of both feet” directly means 2, the same as hint 3. Hint 2 needs to stay vaguer, for example by saying the ancient 步 was longer than today's “step” without saying how many feet it counted.

## Question axes

- move: cause_effect 1, count 1, name_concept 1, odd_one_out 1, origin 1, record 2
- stimulus: none 7
- clue: direct 2, riddle 1, scenario 3, three_facts 1
- answer_kind: number 1, person 1, place 2, thing 2, word 1
- lens: educational_media 2, nature 1, pop_culture 1, popular_science 1, school 1, university 1

## Dropped by the pipeline

- famous-scientists-0: overlap like q-0814: Una ciudad de Prusia tenía siete puentes y nadie lograba cruzarlos todos pasando una sola vez por cada uno. En 1736 yo demostré que era imposible. ¿Quién soy? → Leonhard Euler: The seven bridges puzzle (七桥问题) began in a Prussian city, a Swiss mathematician solved it in 1736, and the city is now in Russia. What is it called today? → Kaliningrad
- idiom-stories-0: overlap like q-2268: About 2,500 years ago, this teacher said “Do not do to others what you do not want done to yourself.” Who is he? → Confucius: Who said “三人行，必有我师焉” (sān rén xíng, bì yǒu wǒ shī yān, “among three people walking, one can be my teacher”)? → Confucius (孔子)
