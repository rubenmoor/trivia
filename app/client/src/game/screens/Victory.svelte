<script lang="ts">
  // «¡Ganaron!»: the full tower with its crown, the finale fireworks, the last answer. rr-coop: every player on top;
  // rr-competitive: «¡Gana Ana!», the winner's tower big, the others' final tracks (plan 163).
  import { t } from "../../lib/i18n.ts";
  import { baseMode, isEndlessMode } from "../../lib/api.ts";
  import type { Game } from "../../lib/types.ts";
  import AnswerPanel from "../AnswerPanel.svelte";
  import Fireworks from "../Fireworks.svelte";
  import Hearts from "../Hearts.svelte";
  import Prompt from "../Prompt.svelte";
  import RankBars from "../RankBars.svelte";
  import SeatTag from "../SeatTag.svelte";
  import Standings from "../Standings.svelte";
  import Tower from "../Tower.svelte";
  import Tracks from "../Tracks.svelte";
  import { MANY_SEATS, seatBlocks, seatNames } from "../seats.ts";

  let { game, levels, busy, onhome }: { game: Game; levels: number; busy: boolean; onhome: () => void } = $props();

  /** Names on the team line before «y n más»: one line at Deck size. */
  const TEAM_NAMES = 4;

  /** Competitive modes: a quiet finish, no fireworks, smaller title (task 2445). */
  const session = $derived(game.session);
  const competitive = $derived(!!session && baseMode(session.mode) === "rr-competitive");
  const timed = $derived(!!session && baseMode(session.mode) === "timed");
  /** Endless simultaneous: the final standings instead of the tower and the hearts. */
  const endless = $derived(!!session && isEndlessMode(session.mode));
  const winner = $derived(session?.seats.findIndex((x) => x.status === "won") ?? -1);
  /** Won as the last one standing, not at the top (decision 278). */
  const standing = $derived(timed ? !(game.last?.correct && session?.timed?.sudden_death) : game.last?.correct === false);
  const others = $derived(session?.seats.map((_, i) => i).filter((i) => i !== winner) ?? []);
</script>

{#if !(competitive || timed)}<Fireworks mode="finale" />{/if}
<section class="screen result victory" class:many={(session?.seats.length ?? 0) > MANY_SEATS} class:calm={competitive || timed}>
  {#if timed && session && winner >= 0}
    <div class="stack">
      {#if !endless}<Tower filled={standing ? game.level - 1 : levels} {levels} drop={!standing} />{/if}
      <SeatTag {session} seat={winner} />
      {#if endless}<p class="winner-points">{t("hud.points", { n: session.seats[winner].points ?? 0 })}</p>{/if}
    </div>
  {:else if competitive && session && winner >= 0}
    <div class="stack">
      <Tower filled={seatBlocks(session, winner, levels, !standing)} {levels} drop={!standing} />
      <SeatTag {session} seat={winner} />
    </div>
  {:else}
    <Tower filled={levels} {levels} drop />
  {/if}
  <div class="stack">
    {#if timed && session && winner >= 0}
      <h1 class="title big gold">{t("screen.victory.winner", { name: session.seats[winner].player ?? winner + 1 })}</h1>
      {#if standing}<p class="milestone">{t("screen.victory.standing")}</p>{/if}
      {#if endless}<Standings {session} />
      {:else}<div class="rest">
        {#each others as i (i)}
          <div class="rest-seat"><SeatTag {session} seat={i} small /><Hearts lives={session.seats[i].lives ?? 0} small /></div>
        {/each}
      </div>{/if}
    {:else if competitive && session && winner >= 0}
      <h1 class="title big gold">{t("screen.victory.winner", { name: session.seats[winner].player ?? winner + 1 })}</h1>
      {#if standing}<p class="milestone">{t("screen.victory.standing")}</p>{/if}
      {#if others.length}<Tracks {session} {levels} seats={others} final />{/if}
    {:else}
      <h1 class="title big gold">{t("screen.victory.title")}</h1>
    {/if}
    {#if game.session && baseMode(game.session.mode) === "rr-coop"}<p class="milestone">{t("screen.victory.team", { names: seatNames(game.session, TEAM_NAMES) })}</p>
    {:else if timed && session && winner >= 0}{#if !standing}<p class="milestone">{t("screen.victory.top", { name: session.seats[winner].player ?? winner + 1 })}</p>{/if}
    {:else if !competitive && game.player}<p class="milestone">{t("screen.victory.top", { name: game.player })}</p>{/if}
    {#if game.last}<AnswerPanel last={game.last} />{/if}
    <RankBars names={!!session} />

    <button class="candy breathe" onclick={onhome} disabled={busy} data-focus-default>{t("action.home")} <Prompt action="confirm" /></button>
  </div>
</section>

<style>
  p {
    margin: 0;
  }
  .title.big {
    font-size: calc(7 * var(--u));
  }
  .title {
    animation: arrive 0.6s var(--spring) backwards;
  }
  .winner-points {
    font-family: var(--font-display);
    font-size: calc(3 * var(--u));
    font-weight: 800;
    color: var(--amber);
  }
  .gold {
    color: var(--amber);
  }
  .milestone {
    font-family: var(--font-display);
    font-size: calc(2 * var(--u));
    font-weight: 700;
    color: var(--sky);
    animation: arrive 0.7s 0.9s var(--spring) backwards;
  }
  .rest {
    display: flex;
    flex-direction: column; /* one name per line */
    align-items: center;
    gap: calc(0.4 * var(--u));
    max-width: 60vw;
  }
  .rest-seat {
    display: flex;
    align-items: center;
    gap: calc(0.5 * var(--u));
  }
  .stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(1.4 * var(--u));
  }
  .many .stack {
    gap: calc(0.8 * var(--u));
  }
  .calm .title.big {
    font-size: calc(4.5 * var(--u));
  }
  .many .title.big {
    font-size: calc(5.5 * var(--u));
  }
  .victory {
    flex-direction: row;
    justify-content: space-evenly;
  }
</style>
