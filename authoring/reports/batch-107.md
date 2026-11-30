# batch-107

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (24): climate-and-regions, qing-dynasty, late-qing-and-republic, idiom-stories, mega-projects, song-ci, modern-tv-dramas, world-cups, swimming, guinness-world-records, silk-road-and-voyages, giant-panda, space-race-and-astronauts, capital-cities, hundred-schools, water-margin, calligraphy, ming-dynasty, crewed-spaceflight, chinese-painting, chinese-sports-stars, ancient-chinese-maths, chinese-medicine-history, famous-scientists
- Merged: 9 (q-28415…q-28423)
- Approved: 8
- Needs work: 1
- Dropped by the pipeline: 5
- Reviewed by: claude-opus-5-5
- Claude calls: 67, about $5.30 at list price; $0.66 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-105, batch-106; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-105 | batch-106 | batch-107 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 19 | 18 | 14 |
| skipped slots |  | 11 | 10 | 11 |
| dropped |  | 14 | 7 | 5 |
| drop rate | ≤ 20.0 % | 73.7 % ✗ | 38.9 % ✗ | 35.7 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 3 | 1 |
| dropped: overlap |  | 13 | 4 | 4 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 1 | 0 | 0 |
| merged |  | 5 | 11 | 9 |
| approved |  | 4 | 11 | 8 |
| needs_work |  | 1 | 0 | 1 |
| needs_work rate | ≤ 20.0 % | 20.0 % ✓ | 0.0 % ✓ | 11.1 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 20.0 % ✗ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 1 | 0 |
| media: recovered by research |  | 0 | 1 | 0 |
| media: no pick at record |  | 0 | 0 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 11.1 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | n/a | no |
| overlap rate | ≤ 20.0 % | 68.4 % ✗ | 22.2 % ✗ | 28.6 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 20.0 % ✗ | 35.7 % ✗ | 42.9 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 1.00 ✓ | 2.40 ✗ | 0.50 ✓ |
| approved 11–15 |  | 2 | 4 | 5 |
| top move | ≤ 25.0 % | 20.0 % ✓ | 18.2 % ✓ | 33.3 % ✗ |
| values move |  | 5 | 10 | 6 |
| top stimulus |  | 100.0 % | 72.7 % | 77.8 % |
| values stimulus |  | 1 | 2 | 3 |
| top clue | ≤ 60.0 % | 40.0 % ✓ | 63.6 % ✗ | 44.4 % ✓ |
| values clue |  | 3 | 4 | 3 |
| top answer_kind | ≤ 40.0 % | 40.0 % ✓ | 27.3 % ✓ | 33.3 % ✓ |
| values answer_kind |  | 4 | 6 | 5 |
| top lens | ≤ 25.0 % | 40.0 % ✗ | 18.2 % ✓ | 22.2 % ✓ |
| values lens |  | 4 | 6 | 6 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 27.3 % ✓ | 22.2 % ✓ |
| mean fun | ≥ 3.40 | 3.00 ✗ | 3.50 ✓ | 3.21 ✗ |
| cost $ |  | $3.93 | $5.32 | $4.83 |
| $ per approved | ≤ $0.35 | $0.98 ✗ | $0.48 ✗ | $0.60 ✗ |
| calls |  | 58 | 65 | 58 |
| calls per approved |  | 14.50 | 5.91 | 7.25 |
| wall time h |  | 0.18 | 0.22 | 0.19 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 8 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: giveaway 1 (0 major)
- Mean |audit − final difficulty|: 1.1; ≥ 3 on 0 of 9 (0 %)
- Audit/review agreement (both accept or both not): 8 of 9 (89 %)
- Sample: 9 audited of 9; 9 Claude calls, about $0.47

Major findings on approved questions:

None.

## Needs work

- **q-28418** (giant-panda) I designed dresses in New York. In 1936 I went to Sichuan in place of my late husband and carried out the first live giant panda to leave China. Who am I? → Ruth Harkness: This doesn't fit the chinese-base bundle. The answer is an American dress designer whose story ends at a Chicago zoo, so it isn't "answerable without any connection to Europe or the Americas", and Chinese families wouldn't know her. It belongs in `base`, or should be dropped.

## Question axes

- move: count 1, identify 1, made_of 1, name_concept 2, origin 1, when 3
- stimulus: detail 1, none 7, photo 1
- clue: direct 4, riddle 2, scenario 3
- answer_kind: number 1, place 1, thing 2, time 3, word 2
- lens: educational_media 1, everyday 2, history 2, language 1, pop_culture 1, school 2

## Dropped by the pipeline

- climate-and-regions-0: overlap like q-26632: Near the city of Yichang in Hubei stands the world's largest power station. What is it? → Three Gorges Dam: You're on a boat on the Yangtze (长江) when the world's biggest ship lift raises the whole boat over 100 m. Which dam is it part of? → Three Gorges Dam (三峡大坝)
- hundred-schools-0: overlap like q-26420: I conquered six states. I made everyone use the same writing, the same coins and the same weights and measures. Who am I? → Qin Shi Huang: I conquered six rival states and made China one country in 221 BC. Thousands of clay soldiers guard my tomb near Xi'an. Who am I? → Qin Shi Huang (秦始皇)
- late-qing-and-republic-0: overlap like q-27673: I organised the first state banquet at the Beijing Hotel on 1 October 1949, and I picked mild Huaiyang dishes from my home region so every guest could enjoy them. Who am I? → Zhou Enlai: I marched on the Long March and later worked in Yan'an. As a schoolboy in Shenyang, I said I study “for the rise of China” (为中华之崛起而读书). Who am I? → Zhou Enlai (周恩来)
- silk-road-and-voyages-0: overlap like q-25815: I'm a kind monk who rides a white horse west to bring back holy books. A monkey, a pig and a quiet giant protect me. Who am I? → Tang Sanzang (唐三藏): In “Journey to the West”, which of the four pilgrims never fights with a weapon? → Tang Sanzang (唐三藏)
- water-margin-0: hard fail: correct 4, unambiguous 5, no_giveaway 3, no_overlap 5: Jiao Ting (焦挺), the wrestler called “Faceless” (没面目), could find no master to take him in. So which mountain stronghold was he heading to join when he met Li Kui? → 枯树山 (Kūshù Shān, “Withered Tree Mountain”)
