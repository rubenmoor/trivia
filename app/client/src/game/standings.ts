// Endless sessions: the ranks shown after the previous question, so the next screen can animate who moved (task 2458).
let before: number[] | null = null;

/** The ranks last shown, and remember `now` for next time. */
export function swapMemory(now: number[]): number[] | null {
  const was = before && before.length === now.length ? before : null;
  before = now;
  return was;
}

/** A new session or the end of one: forget the old ranks. */
export const resetStandings = () => (before = null);

/** Seats in display order: by rank, then seat. */
export const byRank = (ranks: readonly number[]): number[] =>
  ranks.map((_, i) => i).sort((a, b) => ranks[a] - ranks[b] || a - b);
