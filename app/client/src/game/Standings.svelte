<script lang="ts">
  // Endless sessions after a question (task 2458): rr-competitive, every seat's session points and rank, ties share a rank
  // («2 · 2», decision 867); a seat that overtakes another swaps rows with it (FLIP). rr-coop: the team's points.
  import { onDestroy, onMount } from "svelte";
  import { flip } from "svelte/animate";
  import { baseMode } from "../lib/api.ts";
  import { t } from "../lib/i18n.ts";
  import type { SessionView } from "../lib/seats.ts";
  import SeatTag from "./SeatTag.svelte";
  import { byRank, swapMemory } from "./standings.ts";
  import { reducedMotion } from "./timing.ts";

  let { session }: { session: SessionView } = $props();

  /** Beat before the rows move, and the move. */
  const WAIT_MS = 700;
  const MOVE_MS = 900;

  const now = $derived(session.seats.map((s) => s.rank ?? 1));
  const team = $derived(baseMode(session.mode) === "rr-coop");
  const nowPts = $derived(session.seats.map((s) => s.points ?? 0));
  const tied = $derived((i: number) => { const r = shown.length ? shown : now; return r.filter((x) => x === r[i]).length > 1; });

  // `shown` starts at the ranks of the last screen, then jumps to the new ones.
  let shown = $state<number[]>([]);
  /** Points of the same screen as `shown`: old during the beat, so equal points never sit on different ranks. */
  let shownPts = $state<number[]>([]);
  /** Seats that climbed since the last question. */
  let up = $state(new Set<number>());
  let timer: ReturnType<typeof setTimeout> | undefined;
  const reduced = reducedMotion();
  const order = $derived(byRank(shown.length ? shown : now));

  onMount(() => {
    // gallery: `__galleryStandingsFrom` seeds the ranks of the screen before
    const w = window as { __galleryStandingsFrom?: number[]; __galleryStandingsPtsFrom?: number[] };
    const seed = w.__galleryStandingsFrom;
    const mem = swapMemory({ ranks: now, points: nowPts });
    const was = team ? null : (seed ?? mem?.ranks ?? null);
    shown = was ?? now;
    shownPts = (seed ? w.__galleryStandingsPtsFrom : mem?.points) ?? nowPts;
    if (!was) return;
    up = new Set(now.flatMap((r, i) => (r < was[i] ? [i] : [])));
    const frozen = (window as { __galleryStandings?: boolean }).__galleryStandings === true; // gallery: before the swap
    if (frozen) return;
    const jump = () => { shown = now; shownPts = nowPts; };
    if (reduced) jump();
    else timer = setTimeout(jump, WAIT_MS);
  });
  onDestroy(() => clearTimeout(timer));
</script>

{#if team}
  <p class="team glass" data-standings="team"><span>{t("standings.team")}</span> <b>{t("hud.points", { n: session.seats[0]?.points ?? 0 })}</b></p>
{:else}
  <ol class="rows" data-standings="rows">
    {#each order as i (i)}
      <li class="row glass" class:tie={tied(i)} animate:flip={{ duration: reduced ? 0 : MOVE_MS }} data-seat={i}>
        <span class="rank">{shown[i] ?? now[i]}</span>
        <SeatTag {session} seat={i} small />
        {#if up.has(i) && shown[i] === now[i]}<span class="up" aria-hidden="true">▲</span>{/if}
        <b class="pts">{t("hud.points", { n: shownPts[i] ?? nowPts[i] })}</b>
      </li>
    {/each}
  </ol>
{/if}

<style>
  .rows {
    display: flex;
    flex-direction: column;
    gap: calc(0.5 * var(--u));
    margin: 0;
    padding: 0;
    list-style: none;
    min-width: calc(34 * var(--u));
  }
  .row {
    display: flex;
    align-items: center;
    gap: calc(1.2 * var(--u));
    padding: calc(0.4 * var(--u)) calc(1.2 * var(--u));
    border-radius: calc(1 * var(--u));
    font-family: var(--font-display);
    font-size: calc(1.6 * var(--u));
  }
  .rank {
    width: 1.6em;
    font-size: 1.4em;
    font-weight: 800;
    color: var(--paper);
    text-align: center;
  }
  .tie .rank {
    color: var(--mint);
  }
  .tie .rank::after {
    content: "=";
    font-size: 0.6em;
    vertical-align: super;
  }
  .up {
    margin-left: auto;
    color: var(--mint);
    animation: arrive 0.6s var(--spring) backwards;
  }
  .pts {
    margin-left: 1em;
    font-weight: 800;
    color: var(--paper);
  }
  .team {
    margin: 0;
    padding: calc(0.5 * var(--u)) calc(1.4 * var(--u));
    border-radius: calc(1 * var(--u));
    font-family: var(--font-display);
    font-size: calc(2 * var(--u));
  }
</style>
