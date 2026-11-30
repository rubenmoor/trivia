# batch-105

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (28): climate-and-regions, early-china, qing-dynasty, late-qing-and-republic, mythical-creatures, idiom-stories, mega-projects, song-ci, modern-tv-dramas, world-cups, swimming, guinness-world-records, silk-road-and-voyages, giant-panda, space-race-and-astronauts, capital-cities, hundred-schools, water-margin, calligraphy, hong-kong-cinema, ming-dynasty, crewed-spaceflight, chinese-painting, chinese-medicine-history, chinese-sports-stars, solar-system, stars-and-galaxies, famous-scientists
- Merged: 5 (q-28399…q-28403)
- Approved: 4
- Needs work: 1
- Dropped by the pipeline: 14
- Reviewed by: claude-opus-5-5
- Claude calls: 63, about $4.20 at list price; $1.05 per approved
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-103, batch-104; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-103 | batch-104 | batch-105 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 21 | 23 | 19 |
| skipped slots |  | 12 | 9 | 11 |
| dropped |  | 14 | 17 | 14 |
| drop rate | ≤ 20.0 % | 66.7 % ✗ | 73.9 % ✗ | 73.7 % ✗ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 1 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 1 | 5 | 0 |
| dropped: overlap |  | 11 | 12 | 13 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 1 | 0 | 1 |
| merged |  | 7 | 6 | 5 |
| approved |  | 5 | 4 | 4 |
| needs_work |  | 2 | 2 | 1 |
| needs_work rate | ≤ 20.0 % | 28.6 % ✗ | 33.3 % ✗ | 20.0 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 20.0 % ✗ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 33.3 % ✗ | 0.0 % ✓ |
| media: no pick in review 1 |  | 0 | 1 | 0 |
| media: recovered by research |  | 0 | 0 | 0 |
| media: no pick at record |  | 0 | 1 | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 28.6 % ✗ | 16.7 % ✗ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| problems guessed |  | no | no | no |
| overlap rate | ≤ 20.0 % | 52.4 % ✗ | 52.2 % ✗ | 68.4 % ✗ |
| merged/slots 11–15 | ≥ 55.0 % | 33.3 % ✗ | 29.4 % ✗ | 20.0 % ✗ |
| max final−target gap 11–15 | ≤ 1.50 | 0.83 ✓ | 1.00 ✓ | 1.00 ✓ |
| approved 11–15 |  | 4 | 3 | 2 |
| top move | ≤ 25.0 % | 28.6 % ✗ | 50.0 % ✗ | 20.0 % ✓ |
| values move |  | 6 | 4 | 5 |
| top stimulus |  | 100.0 % | 83.3 % | 100.0 % |
| values stimulus |  | 1 | 2 | 1 |
| top clue | ≤ 60.0 % | 57.1 % ✓ | 50.0 % ✓ | 40.0 % ✓ |
| values clue |  | 3 | 3 | 3 |
| top answer_kind | ≤ 40.0 % | 28.6 % ✓ | 50.0 % ✗ | 40.0 % ✓ |
| values answer_kind |  | 5 | 4 | 4 |
| top lens | ≤ 25.0 % | 28.6 % ✗ | 33.3 % ✗ | 40.0 % ✗ |
| values lens |  | 6 | 5 | 4 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | 16.7 % ✓ | 0.0 % ✗ |
| mean fun | ≥ 3.40 | 3.10 ✗ | 3.22 ✗ | 3.00 ✗ |
| cost $ |  | $4.90 | $6.50 | $3.93 |
| $ per approved | ≤ $0.35 | $0.98 ✗ | $1.62 ✗ | $0.98 ✗ |
| calls |  | 66 | 69 | 58 |
| calls per approved |  | 13.20 | 17.25 | 14.50 |
| wall time h |  | 0.20 | 0.22 | 0.17 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail, acked | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 4 (0 %)
- Major among review needs work: 0 of 1 (0 %)
- Problems by kind: giveaway 2 (0 major)
- Mean |audit − final difficulty|: 0.8; ≥ 3 on 0 of 5 (0 %)
- Audit/review agreement (both accept or both not): 4 of 5 (80 %)
- Sample: 5 audited of 5; 5 Claude calls, about $0.27

Major findings on approved questions:

None.

## Needs work

- **q-28400** (chinese-painting) Cui Bai's (崔白) “Magpies and Hare” (双喜图), a Northern Song court painting in color, is nearly 2 m tall. What is it painted on? → Silk (绢): Hint 2 gives the answer away: “fine woven material rather than on paper” rules out both paper options and leaves hemp cloth, which nobody calls fine, so silk is the only fit. Hint 1 already rules out both paper options, so hint 2 should stay vague, for example about Song court workshops or the material's cost, and not describe silk's weave. Optionally, cut “nearly 2 m tall” from the question, since it doesn't help answer it.

## Question axes

- move: analogy 1, cause_effect 1, made_of 1, origin 1, who 1
- stimulus: none 5
- clue: direct 2, riddle 1, three_facts 2
- answer_kind: person 1, place 1, thing 1, word 2
- lens: everyday 1, language 1, pop_culture 1, school 2

## Dropped by the pipeline

- climate-and-regions-0: overlap like q-27440: Long rows of these line the windy Hexi Corridor (河西走廊) around Jiuquan, one of the world's biggest wind power bases. In which province are they? → Gansu: You're driving through the Gobi near Jiuquan, Gansu, home to one of the world's largest clean-power bases. What are the thousands of tall white towers with three spinning blades? → Wind turbines
- early-china-0: overlap like q-27520: At which festival do Chinese families eat zongzi (粽子), pyramid-shaped parcels wrapped in bamboo leaves? → Dragon Boat Festival: After Qu Yuan jumped into the Miluo River (汨罗江), people threw this food into the water to keep the fish away from him. It is sticky rice wrapped in leaves. What is it? → Zongzi (粽子)
- giant-panda-0: overlap like q-28335: You're looking at a skull of Ailuropoda microta, the oldest known species in the panda's own genus, found in a Guangxi cave. About how old is it? → About 2 million years: My skull was found in a cave in Guangxi, next to teeth of the giant ape Gigantopithecus. I was a panda only about 1 m long. What is my scientific name? → Ailuropoda microta
- guinness-world-records-0: overlap like q-2266: Ancient Egyptians threw it away when making mummies. It uses about a fifth of your body's energy. Your awareness comes from it. What is it? → The brain: It weighs about 1.4 kg, sits inside a hard bony case, and has about 86 billion nerve cells, more than any other organ. What is it? → The brain
- hong-kong-cinema-0: overlap like q-28395: I started as an assistant director on Hong Kong TV. Anita Mui played a ghost in my film Rouge (胭脂扣), and Maggie Cheung won in Berlin playing Ruan Lingyu in another. Who am I? → Stanley Kwan (关锦鹏): Stanley Kwan first cast Anita Mui (梅艳芳) as silent-film star Ruan Lingyu in Center Stage (1991), but she pulled out. Who took over the role? → Maggie Cheung (张曼玉)
- hundred-schools-0: overlap like q-26420: I conquered six states. I made everyone use the same writing, the same coins and the same weights and measures. Who am I? → Qin Shi Huang: Shang Yang's reforms made my state strong. I conquered six rival states, and an army of clay soldiers guards my tomb. Who am I? → Qin Shi Huang (秦始皇)
- idiom-stories-1: overlap like q-26273: You're reciting 床前明月光 (chuáng qián míng yuè guāng) at bedtime, like millions of Chinese children. In which dynasty was this poem written? → Tang dynasty: Li Bai stopped skipping lessons after seeing an old woman grinding an iron rod into a needle. Which dynasty did he live in? → The Tang dynasty
- late-qing-and-republic-0: overlap like q-27428: British merchants brought it from India, it made many people sick, and Lin Zexu destroyed huge piles of it at Humen in 1839. What was it? → Opium: In 1839, this Qing official had the foreign merchants' opium destroyed at Humen. Who is he? → Lin Zexu (林则徐)
- qing-dynasty-0: overlap like q-27347: Look at this painted opera face (脸谱). The opera it belongs to is named after which city? → Beijing: The stage art in this photo is named after a Chinese city. Which city? → Beijing
- silk-road-and-voyages-0: overlap like q-26041: In the 1986 TV series “Journey to the West”, Tang Seng heads west with a monkey, a pig and a river ogre. Who else is in the team? → A white dragon horse: You're watching “Journey to the West” on TV. Which of these pilgrims does NOT walk on two legs for most of the journey? → The White Dragon Horse (白龙马)
- solar-system-0: overlap like q-27445: In Li Bai's 静夜思, what comes next: “床前明月光，疑是地上___”? → 霜 (shuāng, “frost”): “I loved wine and long journeys, people call me the Poet Immortal (诗仙), and I once thought the moonlight by my bed was frost on the ground. Who am I?” → Li Bai (李白)
- song-ci-0: overlap like q-27520: At which festival do Chinese families eat zongzi (粽子), pyramid-shaped parcels wrapped in bamboo leaves? → Dragon Boat Festival: I'm wrapped in green leaves and tied with string. Inside is sticky rice, sometimes with red dates or meat. Families eat me at the Dragon Boat Festival (端午节). What am I? → Zongzi (粽子)
- stars-and-galaxies-0: overlap like q-26705: In the old Chinese legend, ten suns burned the earth until a hero shot some down with his bow and arrows. How many did he shoot down? → 9: In the legend of Hou Yi (后羿射日), the sky once had ten of what you see here. How many did Hou Yi shoot down? → 9
- water-margin-0: fact-check wrong: The answer (枯树山, Deadwood Hill, to recruit Bao Xu 丧门神) and the wrong answers are correct. The hints hold up. Peach Blossom is Li Zhong's mountain, Twin Dragon is Lu Zhishen and Wu Song's, and Shi Jin lived at Shaohua. The fun fact is shaky. In the novel, Jiao Ting says he got the nickname 没面目 because he is stiff-tempered, fights people and won't yield to anyone, so people say he has no 'face'. I couldn't find the 'no one would take him in' reason in the sources I checked, and it comes from memory of the original text, not a source I fetched. English Wikipedia says he prefers to stay anonymous in the jianghu.: Wrestler Jiao Ting (焦挺) throws Li Kui to the ground, then becomes his friend. To which mountain does he lead Li Kui to recruit Bao Xu? → 枯树山 (Kūshù Shān, “Withered Tree Mountain”)
