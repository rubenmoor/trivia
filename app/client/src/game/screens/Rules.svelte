<script lang="ts">
  // The rules screen (plans/27-rules.md, task 2460): one full screen per mode, the same layout for all. Shown once per
  // mode after the Mode screen, and again from a «Rules» button on Player / Join. Numbers come from the engine.
  import { CLAIM_MS, JOKERS, LIVES, paceMs, QUESTION_MS, STANDARD_JOKERS } from "../../engine/choice.ts";
  import { LEVELS, PER_LEVEL } from "../../engine/selection.ts";
  import { t } from "../../lib/i18n.ts";
  import { focusControl, pushScope } from "../../lib/input.svelte.ts";
  import type { TextKey } from "../../locales/es.ts";
  import { baseMode } from "../../lib/api.ts";
  import type { GameMode } from "../../lib/types.ts";
  import { jokerIcon } from "../jokers.ts";
  import Icon from "../Icon.svelte";
  import Prompt from "../Prompt.svelte";

  /** `modal`: opened over the Esc menu (Overlay), which must not get the keys. */
  let { mode, busy, ondone, onback, modal = false }: { mode: GameMode; busy: boolean; ondone: () => void; onback: () => void; modal?: boolean } = $props();

  const KEY = {
    solo: "solo", "solo-endless": "endless", gamemaster: "gamemaster", "rr-coop": "rrCoop", "rr-coop-endless": "endlessCoop",
    "rr-competitive": "rrCompetitive", "rr-competitive-endless": "endlessCompetitive", timed: "timed",
    "timed-endless": "endlessTimed",
  } as const;
  const NAME = {
    solo: "mode.standard", "solo-endless": "mode.endless", gamemaster: "mode.gamemaster", "rr-coop": "mode.rrCoop", "rr-coop-endless": "mode.rrCoop",
    "rr-competitive": "mode.rrCompetitive", "rr-competitive-endless": "mode.rrCompetitive", timed: "mode.timed", "timed-endless": "mode.timed",
  } as const;
  // Bullets per mode, in order (keys of `rules.<mode>`); the first is the lead line.
  const BULLETS = {
    solo: ["goal", "play", "lose", "win"],
    "solo-endless": ["goal", "climb", "points", "end"],
    "rr-coop-endless": ["goal", "climb", "points", "end"],
    "rr-competitive-endless": ["goal", "climb", "points", "ranks", "end"],
    gamemaster: ["goal", "play", "levels", "difficulty", "media", "jokers", "answers", "end"],
    "rr-coop": ["goal", "play", "lose", "win"],
    "rr-competitive": ["goal", "play", "lose", "win"],
    timed: ["claim", "lose", "rounds", "count", "hearts", "out", "unclaimed", "win"],
    "timed-endless": ["claim", "points", "time", "unclaimed", "chill", "climb","count", "hearts", "out", "end"],
  } as const satisfies Record<GameMode, readonly string[]>;
  const hasJokers = $derived(mode !== "gamemaster" && baseMode(mode) !== "timed");
  const title = $derived(
    mode === "solo" ? t("rules.name.solo") : mode === "solo-endless" ? t("rules.name.endless")
    : mode === "rr-coop-endless" || mode === "rr-competitive-endless" || mode === "timed-endless" ? t("rules.endlessSuffix", { name: t(NAME[mode]), endless: t("mode.endless") }) : t(NAME[mode]));

  const seconds = (ms: number) => ms / 1000;
  const pace = paceMs("hectic");
  const params = $derived({
    levels: LEVELS,
    cards: PER_LEVEL,
    lives: LIVES,
    question: seconds(QUESTION_MS),
    claim: seconds(CLAIM_MS),
    hint: seconds(pace.hint),
  });
  const text = (id: string) => t(`rules.${KEY[mode]}.${id}` as TextKey, params);

  let section = $state<HTMLElement>();
  $effect(() => {
    const pop = pushScope({
      name: "rules",
      modal,
      whileBusy: modal,
      root: () => section,
      primary: () => section?.querySelector<HTMLElement>("[data-focus-default]") ?? undefined,
      handle: (a) => {
        if (a.type === "confirm") ondone();
        else if (a.type === "back" || (modal && a.type === "menu")) onback();
        else return false;
        return true;
      },
    });
    if (modal) focusControl(section?.querySelector<HTMLElement>("[data-focus-default]"));
    return pop;
  });
</script>

<section class="rules" bind:this={section}>
  <h1 class="title">{t("rules.titleOf", { name: title, rules: t("rules.title") })}</h1>
  <div class="blocks">
    <ul class="block glass-light">
      {#each BULLETS[mode] as id, i (id)}
        <li class:lead={i === 0} style="--i:{i}">{text(id)}</li>
      {/each}
    </ul>
    {#if hasJokers}
      <div class="block glass-light" style="--i:{BULLETS[mode].length}">
        <h2>{t("rules.jokersTitle")} <span class="note">{text("jokers")}</span></h2>
        <ul>
          {#each JOKERS as j (j)}
            <li><Icon name={jokerIcon(j)} /> <b>{STANDARD_JOKERS[j]} × {t(`joker.${j}.name` as TextKey)}</b>{t("rules.jokerSep")}{t(`joker.${j}.rule` as TextKey)}</li>
          {/each}
        </ul>
      </div>
    {/if}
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
    margin: 0;
    padding: calc(0.9 * var(--u)) calc(1.6 * var(--u)) calc(0.9 * var(--u)) calc(3.2 * var(--u));
    border: 1px solid var(--slate-600);
    border-radius: calc(1.2 * var(--u));
    font-size: calc(1.6 * var(--u));
    line-height: 1.35;
    animation: arrive 0.5s calc(0.15s + var(--i, 0) * 0.08s) var(--spring) backwards;
  }
  .block li + li {
    margin-top: calc(0.5 * var(--u));
  }
  .block ul {
    margin: 0;
    padding-left: 0;
  }
  div.block {
    padding-left: calc(1.6 * var(--u));
  }
  div.block ul {
    padding-left: calc(1.6 * var(--u));
  }
  .block h2 {
    margin: 0 0 calc(0.4 * var(--u));
    font-size: calc(1.8 * var(--u));
  }
  .note {
    font-size: calc(1.4 * var(--u));
    font-weight: 400;
  }
  .lead {
    font-family: var(--font-display);
    font-size: calc(2 * var(--u));
    font-weight: 800;
    list-style: none;
    margin-left: calc(-1.6 * var(--u));
  }
  .actions {
    display: flex;
    gap: calc(1.5 * var(--u));
    align-items: center;
  }
</style>
