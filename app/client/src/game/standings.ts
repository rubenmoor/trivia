// Endless sessions: the ranks shown after the previous question, so the next screen can animate who moved (task 2458).
export type Shown = { ranks: number[]; points: number[] };
let before: Shown | null = null;

/** The ranks and points last shown, and remember `now` for next time. */
export function swapMemory(now: Shown): Shown | null {
  const was = before && before.ranks.length === now.ranks.length ? before : null;
  before = now;
  return was;
}

/** A new session or the end of one: forget the old ranks. */
export const resetStandings = () => (before = null);

/** Seats in display order: by rank, then seat. */
export const byRank = (ranks: readonly number[]): number[] =>
  ranks.map((_, i) => i).sort((a, b) => ranks[a] - ranks[b] || a - b);
