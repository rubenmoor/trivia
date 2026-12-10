<script lang="ts">
  // The rules screen (plans/27-rules.md, task 2460): one full screen per mode, the same layout for all. Shown once per
  // mode after the Mode screen, and again from a «Rules» button on Player / Join. Numbers come from the engine.
  import { CLAIM_MS, JOKERS, LIVES, paceMs, QUESTION_MS, STANDARD_JOKERS } from "../../engine/choice.ts";
  import { LEVELS, PER_LEVEL } from "../../engine/selection.ts";
  import { t } from "../../lib/i18n.ts";
  import { pushScope } from "../../lib/input.svelte.ts";
  import type { TextKey } from "../../locales/es.ts";
  import type { GameMode } from "../../lib/types.ts";
  import Icon, { type IconName } from "../Icon.svelte";
  import Prompt from "../Prompt.svelte";

  let { mode, busy, ondone, onback }: { mode: GameMode; busy: boolean; ondone: () => void; onback: () => void } = $props();

  const KEY = { solo: "solo", gamemaster: "gamemaster", "rr-coop": "rrCoop", "rr-competitive": "rrCompetitive", timed: "timed" } as const;
  const NAME = { solo: "mode.standard", gamemaster: "mode.gamemaster", "rr-coop": "mode.rrCoop", "rr-competitive": "mode.rrCompetitive", timed: "mode.timed" } as const;
  const BLOCKS: { id: "goal" | "play" | "end" | "jokers"; icon: IconName }[] = [
    { id: "goal", icon: "crown" },
    { id: "play", icon: "family" },
    { id: "end", icon: "cross" },
    { id: "jokers", icon: "puzzle" },
  ];

  const seconds = (ms: number) => ms / 1000;
  const pace = paceMs("hectic");
  const params = $derived({
    levels: LEVELS,
    cards: PER_LEVEL,
    lives: LIVES,
    question: seconds(QUESTION_MS),
    claim: seconds(CLAIM_MS),
    hint: seconds(pace.hint),
    jokers: JOKERS.map((j) => `${STANDARD_JOKERS[j]} × ${t(`joker.${j}.name` as TextKey)}`).join(", "),
  });
  const text = (id: string) => t(`rules.${KEY[mode]}.${id}` as TextKey, params);

  let section = $state<HTMLElement>();
  $effect(() =>
    pushScope({
      name: "rules",
      root: () => section,
      primary: () => section?.querySelector<HTMLElement>("[data-focus-default]") ?? undefined,
      handle: (a) => {
        if (a.type === "confirm") ondone();
        else if (a.type === "back") onback();
        else return false;
        return true;
      },
    }),
  );
</script>

<section class="rules" bind:this={section}>
  <h1 class="title">{t(NAME[mode])}: {t("rules.title")}</h1>
  <div class="blocks">
    {#each BLOCKS as b, i (b.id)}
      <p class="block glass-light" class:lead={i === 0} style="--i:{i}"><Icon name={b.icon} /> <span>{text(b.id)}</span></p>
    {/each}
  </div>
  <div class="actions">
    <button class="secondary" onclick={onback} disabled={busy} data-focus-id="back"><Icon name="back" /> {t("action.back")} <Prompt action="back" /></button>
    <button class="candy" onclick={ondone} disabled={busy} data-focus-default data-focus-id="done"><Icon name="check" /> {t("rules.gotIt")} <Prompt action="confirm" /></button>
  </div>
</section>

<style>
  .rules {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(1.6 * var(--u));
    padding: var(--safe-y) var(--safe-x);
  }
  .title {
    margin: 0;
    animation: arrive 0.6s var(--spring) backwards;
  }
  .blocks {
    display: flex;
    flex-direction: column;
    gap: calc(1 * var(--u));
    max-width: calc(72 * var(--u));
  }
  .block {
    display: flex;
    align-items: center;
    gap: calc(1.2 * var(--u));
    margin: 0;
    padding: calc(0.9 * var(--u)) calc(1.6 * var(--u));
    border: 1px solid var(--slate-600);
    border-radius: calc(1.2 * var(--u));
    font-size: calc(1.7 * var(--u));
    line-height: 1.35;
    animation: arrive 0.5s calc(0.15s + var(--i) * 0.08s) var(--spring) backwards;
  }
  .lead {
    font-family: var(--font-display);
    font-size: calc(2.1 * var(--u));
    font-weight: 800;
  }
  .actions {
    display: flex;
    gap: calc(1.5 * var(--u));
    align-items: center;
  }
</style>
