# batch-104

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (30): climate-and-regions, early-china, qing-dynasty, late-qing-and-republic, mythical-creatures, idiom-stories, mega-projects, song-ci, modern-tv-dramas, world-cups, swimming, guinness-world-records, silk-road-and-voyages, giant-panda, space-race-and-astronauts, hong-kong-cinema, capital-cities, hundred-schools, water-margin, calligraphy, chinese-cinema, ming-dynasty, crewed-spaceflight, chinese-painting, chinese-medicine-history, chinese-scientists, chinese-sports-stars, solar-system, stars-and-galaxies, famous-scientists
- Merged: 6 (q-28393…q-28398)
- Approved: 4
- Needs work: 2
- Dropped by the pipeline: 17
- Reviewed by: claude-opus-5-5
- Claude calls: 75, about $6.99 at list price; $1.75 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-102, batch-103; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-102 | batch-103 | batch-104 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 29 | 21 | 23 |
| skipped slots |  | 10 | 12 | 9 |
| dropped |  | 16 | 14 | 17 |
| drop rate | ≤ 20.0 % | 55.2 % ✗ | 66.7 % ✗ | 73.9 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 1 | 0 |
| dropped: hard fail no_giveaway |  | 4 | 1 | 5 |
| dropped: overlap |  | 12 | 11 | 12 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 1 | 0 |
| merged |  | 13 | 7 | 6 |
| approved |  | 11 | 5 | 4 |
| needs_work |  | 2 | 2 | 2 |
| needs_work rate | ≤ 20.0 % | 15.4 % ✓ | 28.6 % ✗ | 33.3 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 7.7 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 33.3 % ✗ |
| media: no pick in review 1 |  | 2 | 0 | 1 |
| media: recovered by research |  | 2 | 0 | 0 |
| media: no pick at record |  | 0 | 0 | 1 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 7.7 % ✓ | 28.6 % ✗ | 16.7 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | no |
| overlap rate | ≤ 20.0 % | 41.4 % ✗ | 52.4 % ✗ | 52.2 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 45.0 % ✗ | 33.3 % ✗ | 29.4 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.78 ✓ | 0.83 ✓ | 1.00 ✓ |
| approved 11–15 |  | 7 | 4 | 3 |
| top move | ≤ 25.0 % | 38.5 % ✗ | 28.6 % ✗ | 50.0 % ✗ |
| values move |  | 8 | 6 | 4 |
| top stimulus |  | 84.6 % | 100.0 % | 83.3 % |
| values stimulus |  | 2 | 1 | 2 |
| top clue | ≤ 60.0 % | 53.8 % ✓ | 57.1 % ✓ | 50.0 % ✓ |
| values clue |  | 3 | 3 | 3 |
| top answer_kind | ≤ 40.0 % | 38.5 % ✓ | 28.6 % ✓ | 50.0 % ✗ |
| values answer_kind |  | 6 | 5 | 4 |
| top lens | ≤ 25.0 % | 15.4 % ✓ | 28.6 % ✗ | 33.3 % ✗ |
| values lens |  | 9 | 6 | 5 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 15.4 % ✓ | 0.0 % ✗ | 16.7 % ✓ |
| mean fun | ≥ 3.40 | 3.17 ✗ | 3.10 ✗ | 3.22 ✗ |
| cost $ |  | $7.20 | $4.90 | $6.50 |
| $ per approved | ≤ $0.35 | $0.65 ✗ | $0.98 ✗ | $1.62 ✗ |
| calls |  | 89 | 66 | 69 |
| calls per approved |  | 8.09 | 13.20 | 17.25 |
| wall time h |  | 0.28 | 0.20 | 0.21 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail, acked | ✗ fail, acked | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 4 (0 %)
- Major among review needs work: 1 of 2 (50 %)
- Problems by kind: giveaway 1 (0 major), fact 1 (0 major), media 2 (1 major)
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 6 (0 %)
- Audit/review agreement (both accept or both not): 5 of 6 (83 %)
- Sample: 6 audited of 6; 6 Claude calls, about $0.49

Major findings on approved questions:

None.

## Needs work

- **q-28393** (chinese-cinema) This director's Tuya's Marriage (图雅的婚事), about a herder woman in Inner Mongolia, won the Golden Bear in Berlin in 2007. Who is he? → Wang Quan'an (王全安): The media slot is still 'essential' and its note asks for a captionless portrait of Wang Quan'an, but every candidate is a yurt or grassland scene, so none fits the slot as specified. A portrait would add nothing anyway, since almost nobody knows his face. Change the role to 'illustrative' and drop the note; then candidate 4 (a row of yurts on the Inner Mongolian grassland) works and gives nothing away. The text itself is fine. No suitable picture found for this question.
- **q-28398** (famous-scientists) Évariste Galois (伽罗瓦), who died at 20 after a duel, explained why some equations have no general root formula. What is the lowest degree where this happens? → Degree 5: The question is about a French mathematician and European algebra (Galois, Abel, the 16th-century Italian formulas), with nothing linking it to China. The chinese-base bundle needs questions a Chinese family can answer without any connection to Europe, so this one belongs in base. It can't be rewritten for this bundle without becoming a different question. The picked picture has an unsuitable licence (pd-us-only: PD-US).

## Question axes

- move: cause_effect 1, identify 1, record 1, who 3
- stimulus: none 5, photo 1
- clue: direct 1, riddle 2, three_facts 3
- answer_kind: group 1, person 3, thing 1, word 1
- lens: body_senses 1, everyday 1, history 1, language 1, university 2

## Dropped by the pipeline

- chinese-medicine-history-0: hard fail: correct 4, unambiguous 5, no_giveaway 2, no_overlap 5: Eastern Han court doctor Guo Yu (郭玉) learned acupuncture from Cheng Gao, whose teacher was an old hermit who fished on which river? → Fu River (涪江)
- chinese-painting-0: overlap like q-28389: You stand in front of Cui Bai's (崔白) “Magpies and Hare” (双喜图) in the National Palace Museum in Taipei. In which era was it painted? → Northern Song dynasty: Cui Bai's (崔白) 双喜图 (Shuāngxǐ Tú) is a Northern Song hanging scroll, kept in Taipei, with his signature hidden in the tree trunk. What is it painted on? → Silk (绢)
- early-china-0: overlap like q-27520: At which festival do Chinese families eat zongzi (粽子), pyramid-shaped parcels wrapped in bamboo leaves? → Dragon Boat Festival: They're wrapped in leaves, filled with sticky rice, and legend says people threw them into the river so fish wouldn't eat Qu Yuan. What are they? → Zongzi (粽子)
- giant-panda-0: hard fail: correct 4, unambiguous 5, no_giveaway 3, no_overlap 5: I'm a small panda known from a skull found in a karst cave in Guangxi and described in 2007, and my worn teeth show that I already chewed bamboo. What is my scientific name? → Ailuropoda microta
- guinness-world-records-0: overlap like q-2266: Ancient Egyptians threw it away when making mummies. It uses about a fifth of your body's energy. Your awareness comes from it. What is it? → The brain: It sits safe inside your skull, it lets you think and dream, and it has more nerve cells than any other part of your body. What is it? → The brain
- hundred-schools-0: overlap like q-26420: I conquered six states. I made everyone use the same writing, the same coins and the same weights and measures. Who am I? → Qin Shi Huang: I was King of Qin. I joined six rival states into one China and made everyone use one script and one coin. Clay soldiers guard my tomb. Who am I? → Qin Shi Huang (秦始皇)
- idiom-stories-0: overlap like q-27929: I sat at my loom, then rode to war in my father's place. My ballad ends with two rabbits running side by side, so no one can tell which is the girl. Who am I? → Hua Mulan: I sighed at my loom. The army list had my old father's name, so I bought a horse, dressed as a man and went to war in his place. Who am I? → Hua Mulan (花木兰)
- idiom-stories-1: overlap like q-26273: You're reciting 床前明月光 (chuáng qián míng yuè guāng) at bedtime, like millions of Chinese children. In which dynasty was this poem written? → Tang dynasty: As a boy, Li Bai skipped lessons until he saw an old woman grinding an iron rod into a needle (铁杵磨成针). In which dynasty did he live? → The Tang dynasty
- late-qing-and-republic-0: overlap like q-27428: British merchants brought it from India, it made many people sick, and Lin Zexu destroyed huge piles of it at Humen in 1839. What was it? → Opium: From 3 June 1839, on a beach in Guangdong, workers led by Lin Zexu spent 23 days at big pits of seawater and lime. What event was this? → 虎门销烟 (Hǔmén xiāo yān, Destruction of Opium at Humen)
- qing-dynasty-0: overlap like q-27347: Look at this painted opera face (脸谱). The opera it belongs to is named after which city? → Beijing: This stage art, one of China's national treasures, is named after a Chinese city. Which city? → Beijing
- climate-and-regions-0: hard fail: correct 5, unambiguous 5, no_giveaway 3, no_overlap 4: Tall white towers with three huge spinning blades stand on the Inner Mongolia grassland, making electricity. What are they? → Wind turbines
- mythical-creatures-0: hard fail: correct 5, unambiguous 5, no_giveaway 2, no_overlap 5: This is a makara, an Indian water beast that Tang silversmiths put on their bowls. Its Chinese name lives on in which star sign? → Capricorn (摩羯座)
- silk-road-and-voyages-0: overlap like q-26041: In the 1986 TV series “Journey to the West”, Tang Seng heads west with a monkey, a pig and a river ogre. Who else is in the team? → A white dragon horse: You're watching the pilgrims of “Journey to the West” cross a mountain path. Which of Tang Seng's companions is NOT walking on two feet? → The White Dragon Horse
- solar-system-0: overlap like q-27445: In Li Bai's 静夜思, what comes next: “床前明月光，疑是地上___”? → 霜 (shuāng, “frost”): “I saw moonlight before my bed and thought it was frost on the ground. I raised my head to the Moon, then lowered it and missed home.” Who am I? → Li Bai (李白)
- song-ci-0: overlap like early-china-0: They're wrapped in leaves, filled with sticky rice, and legend says people threw them into the river so fish wouldn't eat Qu Yuan. What are they? → Zongzi (粽子): I'm sticky rice wrapped in leaves and tied with string. People eat me on the fifth day of the fifth lunar month to remember the poet Qu Yuan. What am I? → Zongzi (粽子)
- stars-and-galaxies-0: overlap like q-26705: In the old Chinese legend, ten suns burned the earth until a hero shot some down with his bow and arrows. How many did he shoot down? → 9: In an old Chinese legend, the hero Hou Yi (后羿) used a bow like this one. What did he use it for? → Shooting down extra suns
- water-margin-0: hard fail: correct 4, unambiguous 5, no_giveaway 2, no_overlap 5: The wrestler Jiao Ting (焦挺) throws Li Kui to the ground twice, and the two become friends. Which mountain does Jiao Ting then lead him to, to recruit Bao Xu (鲍旭)? → 枯树山 (Kūshù Shān, “Withered Tree Mountain”)
