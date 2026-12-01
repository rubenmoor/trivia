# tr-zh-Hans-26

Made by `qgen batch --translate zh-Hans` on 2026-11-30 (plan 66, D-81): `chinese-base` questions translated into Simplified Chinese. Generated file: don't edit by hand.

- Sources: 88 (0 stale re-translated)
- Translated: 88
- Approved: 80
- Needs work: 8
- Not travelling: 0 (0 confirmed → `translatable: false`, 0 translated again next run)
- Claude calls: 210, about $12.31 at list price; $0.11 per approved translation (without the audit)
- Review (optional): http://127.0.0.1:8001/review?batch=tr-zh-Hans-26&locale=zh-Hans

## Health

Translation run health (plan 66): this run and the two before it of the same locale, ✓/✗ against the thresholds that apply to translations (`health.py`); audit/review agreement only counts from the spot-check size on. A ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look.

| metric | threshold | tr-zh-Hans-24 | tr-zh-Hans-25 | tr-zh-Hans-26 |
|---|---|---:|---:|---:|
| sources |  | 28 | 300 | 88 |
| stale re-translated |  | 0 | 0 | 0 |
| translated |  | 28 | 300 | 88 |
| not travelling |  | 0 | 0 | 0 |
| not travelling confirmed |  | 0 | 0 | 0 |
| rejected rate | ≤ 20.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| approved |  | 22 | 292 | 80 |
| needs_work |  | 6 | 8 | 8 |
| needs_work rate | ≤ 20.0 % | 21.4 % ✗ | 2.7 % ✓ | 9.1 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 7.1 % ✓ | 0.0 % ✓ | 1.1 % ✓ |
| needs_work: fact | ≤ 10.0 % | 10.7 % ✗ | 2.3 % ✓ | 4.5 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 10.7 % ✗ | 0.3 % ✓ | 3.4 % ✗ |
| needs_work: media | ≤ 10.0 % | 3.6 % ✓ | 0.0 % ✓ | 1.1 % ✓ |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 1.1 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| audited |  | 28 | 60 | 60 |
| audit/review agreement | ≥ 90.0 % | 78.6 % ✗ | 96.7 % ✓ | 96.7 % ✓ |
| cost $ |  | $3.27 | $30.39 | $9.18 |
| $ per approved |  | $0.15 | $0.10 | $0.11 |
| **health** | | ✗ fail | ✓ pass | ✗ fail |

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 55 (0 %)
- Major among review needs work: 3 of 5 (60 %)
- Problems by kind: giveaway 2 (1 major), fact 1 (1 major), overlap 3 (2 major), style 4 (0 major)
- Mean |audit − final difficulty|: 0.6; ≥ 3 on 1 of 60 (2 %)
- Audit/review agreement (both accept or both not): 58 of 60 (97 %)
- Sample: 60 audited of 60; 60 Claude calls, about $3.12

Major findings on approved questions:

None.

## Needs work

- **q-22454** (strange-creatures) 它有一个又长又灵活的鼻子，走路时总把带环纹的尾巴高高翘起。这是什么动物？ → 南美浣熊: The kept illustrative image (a raccoon by water, shown sharp) gives the answer away in Chinese: 南美浣熊 is the only option containing 浣熊. The translator removed the raccoon clue from the text for this reason, but the picture puts it back. For zh-Hans, the image should be replaced with a neutral rainforest or Central/South American forest image, or shown blurred as decorative. The text itself is fine.
- **q-22786** (video-games) 在《超级马力欧》系列游戏里，长得很像图中这种的蘑菇会让马力欧怎样？ → 让他变大: This asks the same fact as approved q-21801 (a red mushroom with white spots like the one in the picture makes Mario bigger), so it is a duplicate in the zh-Hans pool. Drop one of the two; the source pool probably has the same duplicate.
- **q-23051** (football) 足球点球要从球门前的罚球点踢出。罚球点离球门线大约多远？ → 11米: source: The translation itself is fine, but this question asks the same fact as approved q-23860 (“点球大战中你站在点球点上，球门离你大约多远？” → 11米). Keep only one of the two in the pool. A text fix can't solve this.
- **q-24811** (athletics) 1986年，哪个田径投掷项目因顶尖选手快要投出场地，改用了飞得更近的新器材？ → 标枪: source: the fun fact claims Hohn's 104.80 m throw was longer than a football field, but a standard international pitch is about 105 m, so it was slightly shorter. Fix the source fun fact (e.g. "almost as long as a standard football pitch (about 105 m)"), then carry the change into the zh-Hans translation: "1984年，东德选手乌韦·霍恩用旧式标枪投出了104.80米，几乎和一个标准足球场（约105米）一样长。" Fact check: wrong. The answer (javelin) and the hints are correct. The 1986 redesign moved the men's javelin's centre of gravity forward, so it lands sooner and tip-first. Uwe Hohn did throw 104.80 m in 1984 with the old javelin. But the fun fact says this is 'longer than a football field'. A standard international pitch is about 105 m long, so 104.80 m is slightly shorter. Smaller pitches (100–110 m range) vary.
- **q-25999** (classic-tv-series) 《武林外传》里，白展堂在同福客栈当跑堂，那李大嘴当什么？ → 厨子: Fact check: uncertain. The answer (厨子) and the wrong answers are correct. 白展堂 is the 跑堂/店小二, 李大嘴 is the cook, and 吕秀才 is the 账房. 账房, 捕快 and 门房 are not his job. The fun fact is the problem: I found no source saying the name 大嘴 is a pun meaning both 'big eater' and 'loose-lipped'. I did not run a search, so this rests on my own knowledge of the show. The name most likely just refers to his big mouth or big appetite. The description line (没人干得特别好) is also an odd, unsupported claim.
- **q-27533** (peoples-republic) 1970年发射的东方红一号，比另外四个国家的第一颗卫星加起来还重。它大约有多重？ → 173千克: This question duplicates related q-26256, an approved zh-Hans question that asks the same fact: how heavy Dong Fang Hong 1 was, with the answer of about 173 kg. Only one of them should stay in the pool. The translation itself is faithful and reads naturally.
- **q-28345** (space-race-and-astronauts) 火箭准备发射时，发射台附近会立着这样一个时钟。它显示的这种数法叫什么？ → 倒计时: Fact check: wrong. The text is fine (the 1929 film Frau im Mond fun fact is right). But the essential image, STS-125_Launch_big.jpg, is a photo of the Space Shuttle Atlantis launching. It isn't a close-up of a countdown clock, so it doesn't match the question or the media note. This is from memory and I didn't check the file.
- **q-28380** (chinese-sports-stars) 周春秀获得2006年亚运会金牌、2007年世锦赛银牌和2008年北京奥运会铜牌。是哪个项目？ → 马拉松: source: Hint 1 is wrong. Zhou Chunxiu won the London Marathon in 2007, not 2006; in 2006 she won the Seoul marathon. The source hint needs correcting, for example to 'In 2007 she also won a famous big-city race in London.' Translation: the description's quoted 用双脚“走”去拿 stresses walking, which points to the race-walk option and misleads players. Once the source is fixed, render it neutrally, e.g. 每一块都是她靠双脚拿到的.

## Not travelling

None.

## Stale re-translated

None.
