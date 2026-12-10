<script lang="ts">
  // Endless solo, after the session ends (task 2455): points and answers.
  import { t } from "../../lib/i18n.ts";
  import type { Game } from "../../lib/types.ts";
  import Prompt from "../Prompt.svelte";

  let { endless, player, busy, onhome }: { endless: NonNullable<Game["endless"]>; player: string | null; busy: boolean; onhome: () => void } = $props();
</script>

<section class="screen result summary">
  <h1 class="title big">{t("screen.summary.title")}</h1>
  {#if player}<p class="who">{player}</p>{/if}
  <dl class="stats">
    <div><dt>{t("screen.summary.points")}</dt><dd class="points">{endless.points}</dd></div>
    <div><dt>{t("screen.summary.answers")}</dt><dd>{endless.answered}</dd></div>
    <div><dt>{t("screen.summary.difficulty")}</dt><dd>{Math.round(endless.difficulty)}</dd></div>
  </dl>
  <button class="candy breathe" onclick={onhome} disabled={busy} data-focus-default>{t("action.home")} <Prompt action="confirm" /></button>
</section>

<style>
  p {
    margin: 0;
  }
  .who {
    font-family: var(--font-display);
    font-size: calc(2 * var(--u));
    color: var(--amber);
  }
  .stats {
    display: flex;
    gap: calc(4 * var(--u));
    margin: 0;
  }
  dt {
    font-size: calc(1.2 * var(--u));
    color: var(--slate-400);
  }
  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: calc(4 * var(--u));
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .points {
    color: var(--mint);
  }
</style>
