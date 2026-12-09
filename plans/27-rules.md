# 27 — Rules screens

**Status:** draft, English content proposed (task 2453: explain rules); the developer reviews wording and UI, then translation follows

Every game mode needs a rules explanation. This file proposes the content of one full rules screen per mode, in English, plus the uniform way to reach it. Nothing is built or translated yet. Names follow the mode tiles (`en.ts` `mode.*`) and the jokers in [09-jokers.md](09-jokers.md); facts follow [03-game-flow.md](03-game-flow.md) and [13-game-modes.md](13-game-modes.md).

## Where and when
- A full screen (`Rules`), not a dialog: title = mode name, a few short blocks with an icon each, one «Got it» button (primary, Enter/A), Esc/B back.
- First start of a mode (per save, per mode; flag stored in the save): shown automatically after the mode is chosen, before Player/Join/Choice; «Got it» continues the normal flow.
- Afterwards: a «Rules» button on the mode's first setup screen (Player in single player, Join in multiplayer) and in the Esc menu during a game (every mode); both open the same screen, «Got it» returns.
- Same layout for every mode: a one-line goal, «How a turn goes», «You lose when», «You win when», then mode extras (jokers, timer, lives). Max ~6 blocks, ≤ 12 words per bullet, readable from a sofa.
- Open for the developer: gamemaster mode shows rules to the gamemaster only; no auto-show if the save already has a game in that mode (proposal: still show once).

## Shared block «The basics» (modes with levels: solo, gamemaster, taking turns, round-robin competitive)
- 12 levels, easiest first; clear all 12 to win.
- Each level: pick one of 4 question cards; you only see a short description.
- Choose an answer, change your mind if you like, then lock it in with the padlock.
- Right: next level. Wrong: the game is over.
- Questions never repeat inside a game.

## Alone or as group («solo»)
- Goal: reach level 12, alone or as one team around the TV.
- Basics block as above.
- Jokers (standard set): 3 × Hint, 1 × each of Pass & Purge, Fairy, Ms Picky, Trick Shot.
  - Hint: shows a hint, up to three per question.
  - Pass & Purge: swaps the question; optionally the whole topic leaves the game.
  - Fairy: an easier question on the same topic.
  - Ms Picky: a new question on a topic you pick, similar difficulty.
  - Trick Shot: shoot an answer; a wrong one is crossed out, hitting the right one restarts the level.
- No skipping, no undo; flagging a question only notes it for later.
- Customizing the game is possible, but it earns no Steam achievements.

## Gamemaster mode
- Goal: one team plays; one person, the gamemaster, runs the game from the same controls.
- Basics block as above.
- Before the game the gamemaster sets difficulty, bundles, jokers, number of levels, cards per level and whether answers must be submitted.
- Esc opens the gamemaster menu: skip, block, replace or undo a question, jump to a level, change jokers and settings at any time.
- The gamemaster hands out jokers as they see fit.
- No Steam achievements.

## Taking turns («rr-coop»)
- Goal: all players beat the game together as one team.
- One question per player in join order, round after round; whoever's turn it is answers.
- Everyone helps with talk, but only the player on turn picks and locks the answer.
- The team shares one set of jokers (standard set); the player on turn may use what is left.
- A wrong answer ends the game for everybody; a right one on level 12 means everybody wins.
- No timer.

## Round-robin competitive («rr-competitive»)
- Goal: be the first to clear level 12.
- Every player has their own game: own level, own cards, own standard jokers.
- Turns go in join order, one question each.
- A wrong answer puts only that player out; the others play on.
- First to level 12 wins; the last player still in also wins at once.
- No timer.

## Compete simultaneously («timed»)
- Goal: be the last one standing, or win the final round.
- 12 rounds; round n has questions of level n, one question per player still in.
- Everyone sees each question for 30 seconds; a hint appears every 8 seconds.
- Claim: press your key before the others to answer; you then have 6 seconds. A wrong answer or running out of time puts you out at once.
- A right answer scores; others may claim again after it.
- Lives: three hearts each. At the end of a round, every player who gave no answer that round loses a heart. A round where nobody answers costs everyone a heart.
- Round 12 is sudden death: the first right answer wins, a repeat if nobody gets it.
- Only one player left: that player wins. Everyone out in the same round: nobody wins.
- No jokers.

## Content notes for review
- Terms taken from the mode tiles and the English joker names; «Compete simultaneously» is the tile name.
- Numbers (30 s, 8 s, 6 s, three hearts, 12 levels) must come from the engine constants when built, not be typed into strings.
- Wording is a first draft; the developer edits before translation.
