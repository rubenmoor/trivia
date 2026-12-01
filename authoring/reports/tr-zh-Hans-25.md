# tr-zh-Hans-25

Made by `qgen batch --translate zh-Hans` on 2026-11-30 (plan 66, D-81): `chinese-base` questions translated into Simplified Chinese. Generated file: don't edit by hand.

- Sources: 300 (0 stale re-translated)
- Translated: 300
- Approved: 292
- Needs work: 8
- Not travelling: 0 (0 confirmed → `translatable: false`, 0 translated again next run)
- Claude calls: 565, about $33.57 at list price; $0.10 per approved translation (without the audit)
- Review (optional): http://127.0.0.1:8001/review?batch=tr-zh-Hans-25&locale=zh-Hans

## Health

Translation run health (plan 66): this run and the two before it of the same locale, ✓/✗ against the thresholds that apply to translations (`health.py`); audit/review agreement only counts from the spot-check size on. A ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look.

| metric | threshold | tr-zh-Hans-23 | tr-zh-Hans-24 | tr-zh-Hans-25 |
|---|---|---:|---:|---:|
| sources |  | 300 | 28 | 300 |
| stale re-translated |  | 0 | 0 | 0 |
| translated |  | 299 | 28 | 300 |
| not travelling |  | 1 | 0 | 0 |
| not travelling confirmed |  | 1 | 0 | 0 |
| rejected rate | ≤ 20.0 % | 0.3 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| approved |  | 290 | 22 | 292 |
| needs_work |  | 9 | 6 | 8 |
| needs_work rate | ≤ 20.0 % | 3.0 % ✓ | 21.4 % ✗ | 2.7 % ✓ |
| needs_work: giveaway | ≤ 10.0 % | 0.7 % ✓ | 7.1 % ✓ | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 1.0 % ✓ | 10.7 % ✗ | 2.3 % ✓ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 1.3 % ✗ | 10.7 % ✗ | 0.3 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.3 % ✓ | 3.6 % ✓ | 0.0 % ✓ |
| needs_work: difficulty | ≤ 10.0 % | 0.3 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: style | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | 0.0 % ✓ | 0.0 % ✓ |
| audited |  | 60 | 28 | 60 |
| audit/review agreement | ≥ 90.0 % | 98.3 % ✓ | 78.6 % ✗ | 96.7 % ✓ |
| cost $ |  | $29.09 | $3.27 | $30.39 |
| $ per approved |  | $0.10 | $0.15 | $0.10 |
| **health** | | ✗ fail | ✗ fail | ✓ pass |

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 58 (0 %)
- Major among review needs work: 0 of 2 (0 %)
- Problems by kind: giveaway 1 (0 major), overlap 1 (0 major), style 1 (0 major)
- Mean |audit − final difficulty|: 0.5; ≥ 3 on 0 of 60 (0 %)
- Audit/review agreement (both accept or both not): 58 of 60 (97 %)
- Sample: 60 audited of 60; 60 Claude calls, about $3.18

Major findings on approved questions:

None.

## Needs work

- **q-24811** (athletics) 1986年，因为顶尖选手快要扔出场地了，哪个田径投掷项目改用了飞得没那么远的新器械？ → 标枪: source: the fun fact says Hohn's 104.80 m was "longer than a soccer field", but a standard international pitch is about 105 m, so it is about the same length, not longer. The source should say "about as long as a standard football pitch" or "the only throw ever over 100 m". After that, the zh-Hans text can follow it, e.g. “几乎相当于一个标准足球场的长度”. The rest of the translation is faithful and natural. Fact check: wrong. The answer (javelin) is right. The men's javelin was redesigned in 1986 with its centre of gravity moved forward, so it lands tip-first and flies shorter. Discus, hammer and shot put were not changed. Uwe Hohn's 104.80 m on 20 July 1984 is also correct. The claim that it is 'longer than a football pitch' is shaky. A standard international pitch is about 105 m, and a 100 m field is only the minimum. 104.80 m is about the same length, not clearly longer. I did not run a web search; this rests on my own knowledge.
- **q-25999** (classic-tv-series) 《武林外传》里，白展堂是跑堂，那李大嘴是干什么的？ → 厨师: Fact check: uncertain. The answer (厨师) is right. 白展堂 is the waiter (跑堂), 吕秀才 is the accountant (账房), and 邢捕头 is the constable (捕快). Nothing in the show makes 门房 a main role, so the wrong answers hold. The fun fact is unverified. I found no source saying 李大嘴's name is a pun on both greed and talkativeness. The description's claim that nobody does their job well is vague and also unverified. One small point: 李大嘴 was a 捕头 before he became the cook, so 捕快 is not a fully clean distractor for his past.
- **q-27533** (peoples-republic) 1970年发射的东方红一号，比另外四个国家的第一颗卫星加起来还重。它大约有多重？ → 173千克: source: this asks the same fact as approved q-26256 (东方红一号 launched in 1970, “它大约有多重？” → 约173千克). It is a duplicate in the pool, not a translation error. One of the two should be dropped. The zh-Hans translation itself is faithful and natural.
- **q-28181** (chinese-animated-films) 我在上海美术电影制片厂工作，参与导演了《哪吒闹海》（1979年），后来拍了无对白短片《三个和尚》。我是谁？ → 阿达: Fact check: wrong. Hint 2 gives the wrong year. 《三个和尚》(1980) won the Berlin Film Festival Silver Bear for short film in 1981, not 1982. This is from memory, not searched.
- **q-28220** (diving-and-gymnastics) 中国的“三级训练网”从体校选拔苗子开始，到国家队结束。中间那一级是什么？ → 省队: Fact check: uncertain. The answer 省队 is right: the three-level training network is 基层业余体校 → 省/市优秀运动队 (省队) → 国家队. The wrong answers and hints hold up. The fun fact has one inaccuracy: Quan Hongchan was spotted in 2014 at age 7 by Zhanjiang sports-school coach Chen Huafeng during a talent-selection visit to her village primary school, not in her home village by a 体校 coach in general. The 'gold 7 years later' claim fits (Tokyo 2021). I did not check the 省队 hints against a source.
- **q-28262** (chinese-sports-stars) 重庆棋手谭忠怡在德黑兰的淘汰赛中夺得女子国际象棋世界冠军。是哪一年？ → 2017年: Fact check: wrong. The answer 2017 is right (Tan Zhongyi won in Tehran; Ju Wenjun took the title in 2018; the 2025 rematch was Ju vs Tan). Hint 3 is off: 2017 is the year after the 2016 Rio Olympics, not the second year.
- **q-28331** (chinese-sports-stars) 游泳名将乐靖宜在哪一年获得奥运会女子100米自由泳金牌？ → 1996年: Fact check: wrong. Le Jingyi did not win Olympic gold in the women's 100m freestyle. At Atlanta 1996 she won silver (54.12), 0.02s behind Jenny Thompson (USA). Her 1994 Rome world record of 54.01 is correct.
- **q-28366** (popular-chinese-fiction) 琼瑶的第一部小说《窗外》（1963年）在台湾引起轰动。它讲的是怎样的爱情故事？ → 女学生爱上自己的老师: source: hint 1 says the novel is set in the early 1960s, and nobody could confirm that. The novel is semi-autobiographical and is based on Qiong Yao's own high-school romance in the mid-1950s, so the 1960s date is probably wrong. The source hint should drop the decade, e.g. "The heroine, Jiang Yanrong (江雁容), is a high-school girl in Taipei." The translation can then follow: 女主角江雁容是台北的一名高中女生。 Apart from this, the translation is faithful and natural. Fact check: uncertain. The answer (a schoolgirl falls in love with her teacher) is correct. The wrong answers are clearly wrong. 窗外 was Qiong Yao's first novel (1963) and was a sensation. The 1973 film was Lin Ching-hsia's debut. Kang Nan is much older and teaches Chinese. The only weak point is hint 1, which dates the setting to the early 1960s. The novel is semi-autobiographical, and sources I found don't give a setting year. It may really be set in the 1950s, and I could not verify the year.

## Not travelling

None.

## Stale re-translated

None.
