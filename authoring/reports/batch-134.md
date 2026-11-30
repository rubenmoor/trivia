# batch-134

Made by `qgen batch` on 2026-11-30 (plans/19-repo-layout.md, D-36). Generated file: don't edit by hand.

- Bundle: chinese-base
- Language: English
- Subcategories (3): world-cups, swimming, space-race-and-astronauts
- Merged: 2 (q-28478…q-28479)
- Approved: 0
- Needs work: 2
- Dropped by the pipeline: 0
- Reviewed by: claude-opus-5-5
- Claude calls: 16, about $1.08 at list price
- Picked files not cached yet: 0

## Health

Batch health (plan 15): this batch and the two before it (batch-132, batch-133; across the source-locale switch too, decision 233), ✓/✗ against the thresholds in `authoring/data/targets.json`; a ✗ is reported, never a stop (decision 414); `qgen health ack` records the developer's look. Needs-work counts are `record`'s decisions; `problems guessed` = classified from feedback.

| metric | threshold | batch-132 | batch-133 | batch-134 |
|---|---|---:|---:|---:|
| source locale |  | en | en | en |
| mode |  | batch | batch | batch |
| drafts |  | 1 | 0 | 2 |
| skipped slots |  | 2 | 3 | 1 |
| dropped |  | 0 | 0 | 0 |
| drop rate | ≤ 20.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| dropped: hard fail correct |  | 0 | 0 | 0 |
| dropped: hard fail unambiguous |  | 0 | 0 | 0 |
| dropped: hard fail no_giveaway |  | 0 | 0 | 0 |
| dropped: overlap |  | 0 | 0 | 0 |
| dropped: duplicate |  | 0 | 0 | 0 |
| dropped: fact-check wrong |  | 0 | 0 | 0 |
| merged |  | 1 | 0 | 2 |
| approved |  | 0 | 0 | 0 |
| needs_work |  | 1 | 0 | 2 |
| needs_work rate | ≤ 20.0 % | 100.0 % ✗ | n/a | 100.0 % ✗ |
| needs_work: giveaway | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: fact | ≤ 10.0 % | 0.0 % ✓ | n/a | 50.0 % ✗ |
| needs_work: ambiguity | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: overlap | ≤ 1.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| needs_work: media | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| media: no pick in review 1 |  | no | n/a | 0 |
| media: recovered by research |  | no | n/a | 0 |
| media: no pick at record |  | no | n/a | 0 |
| needs_work: difficulty | ≤ 10.0 % | 0.0 % ✓ | n/a | 50.0 % ✗ |
| needs_work: style | ≤ 10.0 % | 100.0 % ✗ | n/a | 50.0 % ✗ |
| needs_work: other | ≤ 10.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| problems guessed |  | no | n/a | no |
| overlap rate | ≤ 20.0 % | 0.0 % ✓ | n/a | 0.0 % ✓ |
| merged/slots 11–15 | ≥ 55.0 % | 33.3 % ✗ | 0.0 % ✗ | 66.7 % ✓ |
| max final−target gap 11–15 | ≤ 1.50 | 0.00 ✓ | n/a | 1.00 ✓ |
| approved 11–15 |  | 0 | 0 | 0 |
| top move | ≤ 25.0 % | 100.0 % ✗ | n/a | 50.0 % ✗ |
| values move |  | 1 | n/a | 2 |
| top stimulus |  | 100.0 % | n/a | 50.0 % |
| values stimulus |  | 1 | n/a | 2 |
| top clue | ≤ 60.0 % | 100.0 % ✗ | n/a | 50.0 % ✓ |
| values clue |  | 1 | n/a | 2 |
| top answer_kind | ≤ 40.0 % | 100.0 % ✗ | n/a | 100.0 % ✗ |
| values answer_kind |  | 1 | n/a | 1 |
| top lens | ≤ 25.0 % | 100.0 % ✗ | n/a | 50.0 % ✗ |
| values lens |  | 1 | n/a | 2 |
| giveaway-step drop rate |  | n/a | n/a | n/a |
| mechanical-check rate |  | n/a | n/a | n/a |
| media share | 15.0 %–50.0 % | 0.0 % ✗ | n/a | 50.0 % ✓ |
| mean fun | ≥ 3.40 | 3.00 ✗ | n/a | 2.50 ✗ |
| cost $ |  | $0.39 | $0.15 | $0.98 |
| $ per approved | ≤ $0.35 | n/a | n/a | n/a |
| calls |  | 6 | 3 | 14 |
| calls per approved |  | n/a | n/a | n/a |
| wall time h |  | 0.05 | 0.03 | 0.09 |
| days |  | 1 | 1 | n/a |
| **health** | | ✗ fail | ✗ fail | ✗ fail |

Deficit to the targets: none.

## Audit

A second LLM reader of a seeded sample (plan 16, `prompts/audit.md`), blind to the review. It changes nothing in the pool; the developer decides its findings in the review tool.

- Major among review approved: 0 of 0
- Major among review needs work: 0 of 2 (0 %)
- Problems by kind: none
- Mean |audit − final difficulty|: 1.0; ≥ 3 on 0 of 2 (0 %)
- Audit/review agreement (both accept or both not): 0 of 2 (0 %)
- Sample: 2 audited of 2; 2 Claude calls, about $0.11

Major findings on approved questions:

None.

## Needs work

- **q-28478** (space-race-and-astronauts) China's Zhurong (祝融) rover landed on Mars in 2021. In which year did the Soviet Mars 3 make the first soft landing on Mars? → 1971: This doesn't fit the chinese-base bundle. The fact being asked is the year of the Soviet Mars 3 landing, and all three hints rely on US missions (Viking, Apollo 11). Zhurong is only a hook, so the question isn't China-centred and needs Europe/Americas context, which the bundle rules out. Move it to `base` (dropping the Zhurong hook if needed), or replace it with a question about a Chinese mission fact such as Tianwen-1 or Zhurong itself.
- **q-28479** (swimming) Watch this harbour. A swimming race across it began in 1906, then stopped after 1978 because the water was too dirty. In which year did it come back? → 2011: The fact check is uncertain. Sources don't confirm the fun fact's claim that early races went from Tsim Sha Tsui to Central, and I can't confirm it either; replace it with a verified fact, such as that the Victoria Recreation Club organised the first race in 1906. The question also hangs on a minor local date that families can't reason towards: the three nearby years can't be told apart from 2011 without already knowing it. The house style calls that a bad question, not a 15. Fact check: uncertain. The answer 2011 is correct. The race started in 1906 and stopped in 1978 for pollution, and the New World Harbour Race revived it in 2011. The 2011 revival matches the 1911 Revolution centenary hint. I could not confirm the fun fact that early races ran from Tsim Sha Tsui to Central. Sources only mention an 1881 swim from Kowloon Point to the Victoria Recreation Club bath house. The HATS (Harbour Area Treatment Scheme) hint is plausible but I did not check it directly.

## Question axes

- move: sequence 1, when 1
- stimulus: none 1, video 1
- clue: direct 1, scenario 1
- answer_kind: time 2
- lens: body_senses 1, school 1

## Dropped by the pipeline

None.
