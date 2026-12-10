<script lang="ts">
  // The HUD (plans/10-visual-design.md, "Layout"): the level with a mini tower of one tick per level, and the
  // player's name (D-28). Shown on Select and Question, so the family always sees what's at stake;
  // on Level the player's name only; in a session the turn seat's tag, large and centred by the host (decision 747) (`level` null), the level is the screen itself. In a session the turn seat's tag.
  import { t } from "../lib/i18n.ts";
  import type { SessionView } from "../lib/seats.ts";
  import { DEFAULT_LEVELS } from "./levels.ts";
  import SeatTag from "./SeatTag.svelte";

  let {
    level,
    levels = DEFAULT_LEVELS,
    player,
    session = null,
    endless = null,
  }: {
    level: number | null;
    levels?: number;
    player: string | null;
    session?: SessionView | null;
    /** Endless solo (task 2455): session points and difficulty instead of the level and its ticks. */
    endless?: { points: number; difficulty: number } | null;
  } = $props();
</script>

<div class="hud" class:multi={!!session}>
  {#if endless}
    <div class="chip glass">
      <span class="level">{t("hud.difficulty", { n: Math.round(endless.difficulty) })}</span>
      <span class="points">{t("hud.points", { n: endless.points })}</span>
    </div>
  {:else if level !== null}
    <div class="chip glass">
      <span class="level">{t("hud.level", { n: level })}</span>
      <span class="ticks" aria-hidden="true">
        {#each Array.from({ length: levels }, (_, i) => i + 1) as l (l)}
          <span class="tick" class:done={l < level} class:now={l === level}></span>
        {/each}
      </span>
    </div>
  {/if}
  {#if session}<SeatTag {session} seat={session.turn} />
  {:else if player}<div class="chip glass player">{player}</div>{/if}
</div>

<style>
  .hud {
    display: flex;
    align-items: center;
    gap: calc(0.8 * var(--u));
  }
  .hud.multi {
    gap: calc(1.4 * var(--u));
  }
  .chip {
    display: flex;
    align-items: center;
    gap: calc(0.9 * var(--u));
    padding: calc(0.35 * var(--u)) calc(1 * var(--u));
    border-radius: calc(0.9 * var(--u));
    font-family: var(--font-display);
    font-size: calc(1.1 * var(--u));
    font-weight: 700;
  }
  .level {
    color: var(--amber);
  }
  .points {
    color: var(--mint);
  }
  .ticks {
    display: flex;
    align-items: flex-end;
    gap: calc(0.18 * var(--u));
  }
  .tick {
    width: calc(0.45 * var(--u));
    height: calc(1 * var(--u));
    border-radius: calc(0.1 * var(--u));
    background: var(--slate-600);
  }
  .tick.done {
    background: var(--mint);
  }
  .tick.now {
    background: var(--amber);
    height: calc(1.3 * var(--u));
  }
  .player {
    color: var(--slate-200);
  }
</style>
