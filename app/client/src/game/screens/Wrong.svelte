<script lang="ts">
  // «¡Oh no!»: the tower crumbles, the right answer, a consolation line; back to Start. In a session the
  // answerer's tag; with `onnext` (rr-competitive, one seat out, decision 279; endless) «Seguir» instead of Start.
  import { seatDevice } from "../../lib/gamepad.svelte.ts";
  import { t } from "../../lib/i18n.ts";
  import { baseMode } from "../../lib/api.ts";
  import type { Game } from "../../lib/types.ts";
  import AnswerPanel from "../AnswerPanel.svelte";
  import { consolation } from "../copy.ts";
  import Prompt from "../Prompt.svelte";
  import RankBars from "../RankBars.svelte";
  import ScoreCount from "../ScoreCount.svelte";
  import SeatTag from "../SeatTag.svelte";
  import Standings from "../Standings.svelte";
  import Tower from "../Tower.svelte";
  import { MANY_SEATS } from "../seats.ts";

  let {
    game,
    last,
    levels,
    blocks,
    busy,
    onhome,
    onnext,
  }: {
    game: Game;
    last: NonNullable<Game["last"]>;
    levels: number;
    blocks: number;
    busy: boolean;
    onhome: () => void;
    onnext?: () => void;
  } = $props();

  /** rr-competitive: one seat is out, the others play on (decision 279). */
  /** Timed: everyone is out at one round end (decision 280). */
  const nobody = $derived(!!game.session && baseMode(game.session.mode) === "timed");
  /** Endless (task 2455): the ladder only steps down, the game goes on. */
  const endless = $derived(!!game.endless);
  const knockout = $derived(!!game.session && baseMode(game.session.mode) === "rr-competitive" && last.seat !== undefined && !endless);
</script>

<section class="screen result wrong" class:many={(game.session?.seats.length ?? 0) > MANY_SEATS}>
  <div class="columns">
    {#if !(nobody && endless)}<Tower filled={blocks} {levels} small crumble={!endless} />{/if}
    <div class="stack">
      {#if nobody}
        <h1 class="title bad">{t("screen.timed.nobody")}</h1>
        {#if !endless}<div class="muted">
          {#each game.session!.seats as _, i (i)}<SeatTag session={game.session!} seat={i} small />{/each}
        </div>{/if}
      {:else if knockout}
        <h1 class="title bad">{t("screen.result.out", { name: game.session!.seats[last.seat!].player ?? last.seat! + 1 })}</h1>
        <SeatTag session={game.session!} seat={last.seat!} />
      {:else}
        <h1 class="title bad">{t("screen.result.wrong")}</h1>
        {#if game.session && last.seat !== undefined}<SeatTag session={game.session} seat={last.seat} />{/if}
      {/if}
      {#if !nobody}<ScoreCount />{/if}
      {#if game.session && endless}<Standings session={game.session} />{/if}
      <AnswerPanel {last} label={t("screen.result.answerWas")} />
      {#if nobody}<!-- the end of endless simultaneous: the standings above -->
      {:else if endless}<p class="consolation">{t("screen.result.endlessDown", { n: game.level })}</p>
      {:else if !knockout}<p class="consolation">{consolation(game.level, levels, game.id)}</p>{/if}
      {#if game.result !== null && !onnext && !(nobody && endless)}<RankBars names={!!game.session} />{/if}
    </div>
  </div>
  {#if onnext}
    <button class="candy" onclick={onnext} disabled={busy} data-focus-default>{t("action.next")} <Prompt action="confirm" device={game.session && game.result === null ? seatDevice(game.session.turn) : null} /></button>
  {:else}
    <button class="candy" onclick={onhome} disabled={busy} data-focus-default>{t("action.home")} <Prompt action="confirm" /></button>
  {/if}
</section>

<style>
  p {
    margin: 0;
  }
  .title {
    animation: arrive 0.6s var(--spring) backwards;
  }
  .muted {
    display: flex;
    flex-direction: column; /* one name per line */
    align-items: center;
    gap: calc(0.4 * var(--u));
    opacity: 0.45;
    filter: grayscale(1);
  }
  .bad {
    color: var(--coral);
  }
  .columns {
    display: flex;
    align-items: center;
    gap: calc(4 * var(--u));
  }
  .stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(1.4 * var(--u));
  }
  .many,
  .many .stack {
    gap: calc(0.8 * var(--u));
  }
  .consolation {
    max-width: calc(56 * var(--u));
    font-family: var(--font-display);
    font-size: calc(2 * var(--u));
    font-weight: 600;
    color: var(--paper);
    animation: arrive 0.6s 1.2s var(--spring) backwards;
  }
</style>
