# tr-zh-Hans-27

Made by `qgen batch --translate zh-Hans` on 2026-11-30 (plan 66, D-81): `chinese-base` questions translated into Simplified Chinese. Generated file: don't edit by hand.

- Sources: 8 (0 stale re-translated)
- Translated: 8
- Approved: 1
- Needs work: 7
- Not travelling: 0 (0 confirmed → `translatable: false`, 0 translated again next run)
- Claude calls: 32, about $1.44 at list price; $1.04 per approved translation (without the audit)
- Review (optional): http://127.0.0.1:8001/review?batch=tr-zh-Hans-27&locale=zh-Hans

## Health

Translation run health (plan 66): this run and the two before it of the same locale, ✓/✗ against the thresholds that apply to translations (`health.py`); audit/review agreement only counts from the spot-check size on. A ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look.

| metric | threshold | tr-zh-Hans-25 | tr-zh-Hans-26 | tr-zh-Hans-27 |
|---|---|---:|---:|---:|
| sources |  | 300 | 88 | 8 |
| stale re-translated |  | 0 | 0 | 0 |
| translated |  | 300 | 88 | 8 |
| not travelling |  | 0 | 0 | 0 |
| not travelling confirmed |  | 0 | 0 | 0 |
| rejected rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| approved |  | 292 | 80 | 1 |
| needs_work |  | 8 | 8 | 7 |
| needs_work rate | ≤ 20.0 % | 2.7 % ✓ | 9.1 % ✓ | 87.5 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | 1.1 % ✓ | 12.5 % ✗ |
| needs_work: fact | ≤ 10.0 % | 2.3 % ✓ | 4.5 % ✓ | 50.0 % ✗ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.3 % ✓ | 3.4 % ✗ | 37.5 % ✗ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | 1.1 % ✓ | 12.5 % ✗ |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 1.1 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| audited |  | 60 | 60 | 8 |
| audit/review agreement | ≥ 90.0 % | 96.7 % ✓ | 96.7 % ✓ | 62.5 % ✗ |
| cost $ |  | $30.39 | $9.18 | $1.04 |
| $ per approved |  | $0.10 | $0.11 | $1.04 |
| **health** | | ✓ pass | ✗ fail | ✗ fail |

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 1 (0 %)
- Major among review needs work: 4 of 7 (57 %)
- Problems by kind: giveaway 1 (1 major), fact 1 (1 major), overlap 3 (3 major)
- Mean |audit − final difficulty|: 0.2; ≥ 3 on 0 of 8 (0 %)
- Audit/review agreement (both accept or both not): 5 of 8 (62 %)
- Sample: 8 audited of 8; 8 Claude calls, about $0.40

Major findings on approved questions:

None.

## Needs work

- **q-22454** (strange-creatures) 它尾巴上有一圈圈环纹，鼻子又长又灵活，走路时总把尾巴高高翘起。这是什么动物？ → 南美浣熊: The image is a raccoon. In Chinese only the answer 南美浣熊 contains 浣熊, so the picture points straight at it. The translator dropped the "related to the raccoon" clue for exactly this reason, but the image brings it back (source: the media is also the wrong animal; it should be a coati photo). Hint 1 also needs work. The range "from Mexico to Argentina" fits the coati genus, but 南美浣熊 strictly names the South American coati (Nasua nasua), which doesn't live in Mexico. Either change hint 1 to "从哥伦比亚、委内瑞拉一直到阿根廷北部" or use the genus-level name 长鼻浣熊 as the answer. Fact check: wrong. Hint 1 is false for the South American coati (Nasua nasua). Its range is Colombia and Venezuela south to Uruguay and northern Argentina, and it isn't found in Mexico. The Mexico-to-Argentina span mixes in other coatis, such as the white-nosed coati. The image is also a raccoon (query 'raccoon in forest'), not a coati. It shows the wrong animal and gives away the 'close relative' hint. The answer, the wrong answers and the fun fact (coatis rotate their hind ankles to descend trees headfirst) are fine. I checked this from memory and ran no searches.
- **q-22786** (video-games) 在《超级马力欧》游戏里，长得很像图中这种的蘑菇会让马力欧怎么样？ → 让他变大: This duplicates the approved q-21801, which asks the same thing: what a red mushroom with white spots like the one in the picture does to Mario. The answer is the same ("他会变大"). One of the two should be dropped from the zh-Hans pool. Separately, «长得很像图中这种的蘑菇» reads a little awkwardly.
- **q-23051** (football) 足球比赛罚点球时，球放在球门前的点球点上。点球点离球门线大约多远？ → 11米: This duplicates approved q-23860 (“点球大战中你站在点球点上，球门离你大约多远？” → 11米). Both ask how far the penalty spot is from the goal, so the zh-Hans pool should keep only one of them. The translation itself is accurate and natural; hint 3 (十二码) and the fun fact are correct.
- **q-24811** (athletics) 1986年，因为顶尖选手快把器材扔出场地尽头，哪个田径投掷项目的器材被改得飞不远了？ → 标枪: source: the fun fact says Hohn's 104.80 m throw was longer than a football pitch, but the standard international pitch is 105 m. The source's fun fact should say "almost as long as a standard football pitch (105 m)". The translation copies the source faithfully, so it should be redone once the source is corrected. Fact check: wrong. The answer (标枪) is right. In 1986 the men's javelin was redesigned, with its centre of gravity moved forward, so it nose-dived sooner. Uwe Hohn did throw 104.80 m in 1984 in East Berlin. The fun fact is wrong that this is 'longer than a football pitch'. A standard international pitch is 105 m, and 104.80 m is just under that.
- **q-25999** (classic-tv-series) 《武林外传》里，白展堂在同福客栈是跑堂的，那李大嘴是干什么的？ → 厨子: Fact check: uncertain. Answer is right: 李大嘴 is the cook (厨子) at 同福客栈, 白展堂 is 跑堂, 吕秀才 is the 账房先生. The wrong answers also fit: 账房 (吕秀才), 捕快 (the 捕头 role belongs to others, though 李大嘴 was once a 捕头 per one fan wiki, not an inn job) and 门房 (none). The fun fact that 大嘴 is a pun on 'eats a lot' and 'loose-mouthed, boasts' could not be verified. My search found no source for the name's origin. It reads as the author's guess. Hint 2 'in the 后堂' is vague, since the kitchen is usually called 后厨.
- **q-27533** (peoples-republic) 1970年发射的东方红一号，比另外四个国家的第一颗卫星加起来还重。它大约有多重？ → 173千克: This duplicates the approved q-26256 (subcategory 探月与探火). That question also asks how heavy 东方红一号 was, and its answer is also about 173千克. The translation itself is faithful and natural. The duplicate comes from the source pool, so one of the two questions should be dropped, or this one should ask a different fact about the satellite.
- **q-28380** (chinese-sports-stars) 周春秀在2006年亚运会夺金，2007年世锦赛摘银，2008年北京奥运会获铜。她的项目是什么？ → 马拉松: source: Hint 1 is wrong. Zhou Chunxiu won the London Marathon in 2007, not 2006. Deena Kastor won the women's race in 2006. The translation repeats this error faithfully, so the source needs correcting first, for example to "In 2007 she also won a famous big-city race in London" or to a hint without a date. Hint 2 is also loose: the Beijing 2008 marathon started at Tiananmen Square and finished in the stadium. A better wording would be that the race runs mostly on city streets and ends inside a stadium.

## Not travelling

None.

## Stale re-translated

None.
