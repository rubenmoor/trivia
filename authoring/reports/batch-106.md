# batch-106

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (27): climate-and-regions, early-china, qing-dynasty, late-qing-and-republic, mythical-creatures, idiom-stories, mega-projects, song-ci, modern-tv-dramas, world-cups, swimming, guinness-world-records, silk-road-and-voyages, giant-panda, space-race-and-astronauts, capital-cities, hundred-schools, water-margin, calligraphy, hong-kong-cinema, ming-dynasty, crewed-spaceflight, chinese-sports-stars, chinese-medicine-history, solar-system, stars-and-galaxies, famous-scientists
- Merged: 11 (q-28404…q-28414)
- Approved: 11
- Needs work: 0
- Dropped by the pipeline: 7
- Reviewed by: claude-opus-5-5
- Claude calls: 76, about $5.90 at list price; $0.54 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-104, batch-105; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-104 | batch-105 | batch-106 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 23 | 19 | 18 |
| skipped slots |  | 9 | 11 | 10 |
| dropped |  | 17 | 14 | 7 |
| drop rate | ≤ 20.0 % | 73.9 % ✗ | 73.7 % ✗ | 38.9 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 5 | 0 | 3 |
| dropped: overlap |  | 12 | 13 | 4 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 1 | 0 |
| merged |  | 6 | 5 | 11 |
| approved |  | 4 | 4 | 11 |
| needs_work |  | 2 | 1 | 0 |
| needs_work rate | ≤ 20.0 % | 33.3 % ✗ | 20.0 % ✓ | 0.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 20.0 % ✗ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 33.3 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 1 | 0 | 1 |
| media: recovered by research |  | 0 | 0 | 1 |
| media: no pick at record |  | 1 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 16.7 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | n/a |
| overlap rate | ≤ 20.0 % | 52.2 % ✗ | 68.4 % ✗ | 22.2 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 29.4 % ✗ | 20.0 % ✗ | 35.7 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 1.00 ✓ | 2.40 ✗ |
| approved 11–15 |  | 3 | 2 | 4 |
| top move | ≤ 25.0 % | 50.0 % ✗ | 20.0 % ✓ | 18.2 % ✓ |
| values move |  | 4 | 5 | 10 |
| top stimulus |  | 83.3 % | 100.0 % | 72.7 % |
| values stimulus |  | 2 | 1 | 2 |
| top clue | ≤ 60.0 % | 50.0 % ✓ | 40.0 % ✓ | 63.6 % ✗ |
| values clue |  | 3 | 3 | 4 |
| top answer_kind | ≤ 40.0 % | 50.0 % ✗ | 40.0 % ✓ | 27.3 % ✓ |
| values answer_kind |  | 4 | 4 | 6 |
| top lens | ≤ 25.0 % | 33.3 % ✗ | 40.0 % ✗ | 18.2 % ✓ |
| values lens |  | 5 | 4 | 6 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 16.7 % ✓ | 0.0 % ✗ | 27.3 % ✓ |
| mean fun | ≥ 3.40 | 3.22 ✗ | 3.00 ✗ | 3.50 ✓ |
| cost $ |  | $6.50 | $3.93 | $5.32 |
| $ per approved | ≤ $0.35 | $1.62 ✗ | $0.98 ✗ | $0.48 ✗ |
| calls |  | 69 | 58 | 65 |
| calls per approved |  | 17.25 | 14.50 | 5.91 |
| wall time h |  | 0.22 | 0.18 | 0.22 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 11 (0 %)
- Major among review needs work: 0 of 0
- Problems by kind: giveaway 1 (0 major), difficulty 1 (0 major)
- Mean |audit − final difficulty|: 1.3; ≥ 3 on 1 of 11 (9 %)
- Audit/review agreement (both accept or both not): 11 of 11 (100 %)
- Sample: 11 audited of 11; 11 Claude calls, about $0.59

Major findings on approved questions:

None.

## Needs work

None.

## Question axes

- move: cause_effect 1, count 1, estimate 1, made_of 1, name_concept 1, origin 1, purpose 1, sequence 2, when 1, who 1
- stimulus: none 8, photo 3
- clue: direct 7, riddle 1, scenario 1, three_facts 2
- answer_kind: number 2, person 2, place 1, thing 2, time 1, word 3
- lens: educational_media 2, everyday 2, history 2, pop_culture 1, school 2, university 2

## Dropped by the pipeline

- climate-and-regions-0: overlap like q-21619: Look at the photo: Mongolian nomads in the Gobi Desert live in this round home they can take apart and carry along. What is it called? → Yurt: Look at this round white tent on the grassland. Who traditionally lives in it? → Herders (牧民)
- hundred-schools-0: overlap like q-25863: Long ago, a rabbit ran into a tree stump like this one, and a man caught it. He then stopped working and waited by the stump for more. What was his job? → Farmer: In a Han Feizi (韩非子) story, a Song farmer sees a rabbit run into a tree stump and die. He drops his hoe and waits there every day. What does he get? → No rabbits, and everyone laughs at him
- calligraphy-0: hard fail: correct 5, unambiguous 4, no_giveaway 3, no_overlap 5: This tidy regular script was popular in the early Ming dynasty. Its name, 台阁体 (táigé tǐ), comes from what kind of place? → Imperial government offices
- giant-panda-0: hard fail: correct 5, unambiguous 5, no_giveaway 3, no_overlap 5: I was a New York dress designer, not a scientist. In 1936 I carried a baby giant panda from Sichuan to America, the first live panda brought to the West. Who am I? → Ruth Harkness
- modern-tv-dramas-1: overlap like q-27741: In Eternal Love (三生三世十里桃花), Crown Prince Ye Hua (夜华) falls for the mortal Su Su, who is really Bai Qian. What is his true form? → A black dragon: You're watching Yang Mi and Mark Chao in Eternal Love (三生三世十里桃花). Which of these characters will you NOT meet? → Hua Qiangu (花千骨)
- song-ci-0: overlap like q-25738: Plum blossom flowers in the snow. With two plants that stay green all winter, it makes the “Three Friends of Winter” (岁寒三友). Which two? → Pine and bamboo: I bloom on bare branches in the coldest weeks of winter, often in the snow, and poets love my faint smell. What flower am I? → Plum blossom (梅花)
- water-margin-0: hard fail: correct 4, unambiguous 5, no_giveaway 2, no_overlap 5: No band will take in the wrestler Jiao Ting (焦挺), so after he throws Li Kui to the ground, where is he heading to join outlaws? → 枯树山 (Kūshù Shān, “Dead Tree Mountain”)
