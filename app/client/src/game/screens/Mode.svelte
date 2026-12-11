<script lang="ts">
  // The Mode screens (plans/04-ui-tv-display.md, "Mode"; MD-7, decision 314), right after Start (decision 747): first
  // «Solo o en grupo» or «Multijugador», then the mode itself: «12 questions to the top» or «Endless» | separator | gamemaster mode (decision 870), or the multiplayer modes in
  // two screens (decision 870): «How do you play?» (rr-coop, rr-competitive, timed), then «What's the goal?» (the
  // base mode or its endless mode). Only the built modes show (dev mode
  // shows the unbuilt ones marked, decision 293); with no multiplayer mode to show, the first step is skipped.
  // Preset (modePreset.ts, task 2114): the pick kept for Back, else `?mode=`, else the last mode played (the save's newest
  // game's, if shown), else the standard mode; with the kind step, that mode's kind. «Seguir» (Enter/A anywhere) goes
  // on, Space/X picks the ring's tile, a tile's letter picks it and moves the ring, Back goes a step back.
  import { onMount, untrack } from "svelte";
  import { BUILT_MODES, MODES, baseMode, fetchLastMode, isEndlessMode } from "../../lib/api.ts";
  import { devMode } from "../../lib/desktop.ts";
  import { show } from "../../lib/focus.ts";
  import { t } from "../../lib/i18n.ts";
  import type { TextKey } from "../../locales/es.ts";
  import { pushScope, type Keys } from "../../lib/input.svelte.ts";
  import type { GameMode } from "../../lib/types.ts";
  import { modePreset, type Kind, type Stage } from "../modePreset.ts";
  import Icon, { type IconName } from "../Icon.svelte";
  import OptionButton from "../OptionButton.svelte";
  import Prompt from "../Prompt.svelte";
  import { sfx } from "../sound.svelte.ts";

  let {
    busy,
    mode,
    onnext,
    onback,
  }: {
    busy: boolean;
    /** The pick kept in Game.svelte from an earlier visit (Back from a later screen), else null: the preset applies. */
    mode: GameMode | null;
    onnext: (mode: GameMode) => void;
    onback: () => void;
  } = $props();

  interface Tile {
    id: GameMode;
    name: string;
    about: string;
    key: string;
    icon: IconName;
    /** The task that ships an unbuilt mode: only dev mode shows the tile (decision 293). */
    ships?: string;
  }
  /** A tile from catalog keys. */
  const tile = (id: GameMode, name: TextKey, about: TextKey, key: TextKey, icon: IconName, ships?: string): Tile =>
    ({ id, name: t(name), about: t(about), key: t(key).toLowerCase(), icon, ships });
  const shown = (m: Tile) => !m.ships || BUILT_MODES.includes(m.id) || devMode;

  const SINGLE = [
    tile("solo", "mode.standard", "mode.soloAbout", "mode.soloKey", "family"),
    tile("solo-endless", "mode.endless", "mode.endlessAbout", "mode.endlessKey", "bolt"),
    tile("gamemaster", "mode.gamemaster", "mode.gamemasterAbout", "mode.gamemasterKey", "mic"),
  ];
  const HOW = [
    tile("rr-coop", "mode.rrCoop", "mode.rrCoopAbout", "mode.rrCoopKey", "puzzle", "1465"),
    tile("rr-competitive", "mode.rrCompetitive", "mode.rrCompetitiveAbout", "mode.rrCompetitiveKey", "crown", "1466"),
    tile("timed", "mode.timed", "mode.timedAbout", "mode.timedKey", "rocket", "1467"),
  ].filter(shown);
  const MULTI = HOW;
  /** The goals of a way of playing: its base mode, its endless mode when it is shown. */
  const goalsOf = (how: GameMode): Tile[] =>
    [
      tile(how, "mode.standard", "mode.goalStandardAbout", "mode.soloKey", "family"),
      tile(`${how}-endless` as GameMode, "mode.endless", "mode.endlessAbout", "mode.endlessKey", "bolt"),
    ].filter((g) => g.id === how || MODES.includes(g.id) && (BUILT_MODES.includes(g.id) || devMode));

  const KINDS = [
    { id: "single", name: t("mode.solo"), about: t("mode.soloKind"), key: t("mode.soloKey").toLowerCase(), icon: "family" as IconName },
    { id: "multi", name: t("mode.multi"), about: t("mode.multiAbout"), key: t("mode.multiKey").toLowerCase(), icon: "gamepad" as IconName },
  ].filter((k) => k.id === "single" || MULTI.length);

  const SHOWN = [...SINGLE, ...MULTI, ...MULTI.flatMap((m) => goalsOf(m.id))].map((m) => m.id);
  const kept = untrack(() => mode);
  const preset = (last: GameMode | null) => modePreset(kept, last, SHOWN, KINDS.length);
  let pick = $state<GameMode>(preset(null).pick);
  let kind = $state<Kind>(preset(null).kind);
  let stage = $state<Stage>(preset(null).stage);
  let section = $state<HTMLElement>();
  let nextButton = $state<HTMLButtonElement>();

  onMount(async () => {
    if (kept) return;
    const launch = new URLSearchParams(location.search).get("mode") as GameMode | null;
    ({ pick, kind } = preset(launch ?? (await fetchLastMode().catch(() => null))));
  });

  /** The way of playing picked on «How do you play?» (the first one for a pick of the other kind). */
  const how = $derived(MULTI.find((m) => m.id === baseMode(pick))?.id ?? MULTI[0]?.id);
  const list = $derived(stage === "single" ? SINGLE : stage === "multi" ? MULTI : goalsOf(how));
  /** A pick of the other kind (the preset) gives way to the stage's first tile. */
  const chosen = $derived(
    stage === "multi" ? how : list.some((m) => m.id === pick) ? pick : list[0].id,
  );

  /** A tile pick; on «How do you play?» it keeps the goal. */
  const choose = (id: GameMode) => (pick = stage === "multi" && isEndlessMode(pick) ? (`${id}-endless` as GameMode) : id);

  function next() {
    if (busy) return;
    if (stage === "kind") {
      sfx("whoosh"); // the other steps get it from Game's transition
      stage = kind;
    } else if (stage === "multi") {
      sfx("whoosh");
      // the goal of the last pick carries over to the new way of playing
      const endless = `${how}-endless` as GameMode;
      pick = isEndlessMode(pick) && goalsOf(how).some((g) => g.id === endless) ? endless : how;
      stage = "goal";
    } else onnext(chosen);
  }

  function back() {
    if (stage === "goal") stage = "multi";
    else if (stage !== "kind" && KINDS.length > 1) stage = "kind";
    else onback();
  }

  const tiles = $derived(stage === "kind" ? KINDS : list);
  const keys = $derived<Keys>(
    Object.fromEntries(tiles.map((m) => [m.key, { type: "letter", key: m.key }])),
  );

  // A tile's letter picks it and takes the ring; Enter/A is «Seguir» (primary), Space/X the ring's tile, Backspace back;
  // Esc falls through to the overlay.
  $effect(() =>
    pushScope({
      name: "mode",
      root: () => section,
      primary: () => nextButton,
      get keys() {
        return keys;
      },
      handle: (a) => {
        if (a.type === "letter") {
          const hit = tiles.find((m) => m.key === a.key);
          if (!hit) return false;
          if (stage === "kind") kind = hit.id as Kind;
          else choose(hit.id as GameMode);
          if (section) show(section.querySelector<HTMLElement>(`[data-focus-id="${stage === "kind" ? "kind" : "mode"}-${hit.id}"]`), "mode", section);
        } else if (a.type === "back") back();
        else return false;
        return true;
      },
    }),
  );
</script>

<section class="mode-screen" bind:this={section}>
  <h1 class="title">{t(stage === "kind" ? "mode.kindTitle" : stage === "multi" ? "mode.howTitle" : stage === "goal" ? "mode.goalTitle" : "mode.title")}</h1>

  {#if stage === "kind"}
    <div class="pick-row" role="radiogroup" data-line>
      {#each KINDS as k, i (k.id)}
        {@render card(`kind-${k.id}`, k.name, k.about, k.key, k.icon, k.id === kind, i, () => (kind = k.id as Kind))}
      {/each}
    </div>
  {:else if stage === "single"}
    <div class="pick-row" role="radiogroup" data-line>
      {#each SINGLE as m, i (m.id)}
        {#if m.id === "gamemaster"}<span class="separator" aria-hidden="true"></span>{/if}
        {@render card(`mode-${m.id}`, m.name, m.about, m.key, m.icon, m.id === chosen, i, () => (pick = m.id))}
      {/each}
    </div>
  {:else if stage === "multi"}
    <div class="pick-row" role="radiogroup" data-line>
      {#each [["mode.howCoop", ["rr-coop"]], ["mode.howCompetitive", ["rr-competitive", "timed"]]] as [title, ids], g (title)}
        {#if g > 0}<span class="separator" aria-hidden="true"></span>{/if}
        <div class="group">
          <h2 class="group-title">{t(title as TextKey)}</h2>
          <div class="pick-row" data-line>
            {#each list.filter((m) => ids.includes(m.id)) as m (m.id)}
              {@render card(`mode-${m.id}`, t(m.id === "timed" ? "mode.howSimultaneous" : "mode.howTurns"), m.about, m.key, m.icon, m.id === chosen, list.indexOf(m), () => choose(m.id), true)}
            {/each}
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="pick-row" role="radiogroup" data-line>
      {#each list as m, i (m.id)}
        {@render card(`mode-${m.id}`, m.name, m.about, m.key, m.icon, m.id === chosen, i, () => choose(m.id))}
      {/each}
    </div>
  {/if}

  <div class="pick-row actions" data-line>
    <button class="secondary" onclick={back} disabled={busy} data-focus-id="back"><Icon name="back" /> {t("action.back")} <Prompt action="back" /></button>
    <button class="candy" bind:this={nextButton} onclick={next} disabled={busy} data-focus-default data-focus-id="next"><Icon name="next" /> {t("action.next")} <Prompt action="confirm" /></button>
  </div>
</section>

{#snippet card(id: string, name: string, about: string, key: string, glyph: IconName, on: boolean, i: number, pickIt: () => void, local = false)}
  <OptionButton
    class="card"
    {on}
    style="--i:{i + 1}"
    role="radio"
    aria-checked={on}
    onclick={pickIt}
    disabled={busy}
    data-focus-id={id}
    caption={name}
  >
    {#snippet icon()}<Icon name={glyph} />{/snippet}
    {#snippet chip()}<Prompt action={{ type: "letter", key }} hold />{/snippet}
    {#if local}<span class="label local">{t("mode.local")}</span>{/if}
    <span class="label">{about}</span>
  </OptionButton>
{/snippet}

<style>
  .mode-screen {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(1.6 * var(--u));
    padding: var(--safe-y) var(--safe-x);
    text-align: center;
  }
  .title {
    animation: arrive 0.6s var(--spring) backwards;
  }
  :global(.card) {
    min-width: calc(24 * var(--u));
    max-width: calc(30 * var(--u));
  }
  .separator {
    align-self: stretch;
    border-left: 2px solid var(--slate-600);
  }
  .group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(0.6 * var(--u));
  }
  .group-title {
    margin: 0;
    color: var(--sky);
  }
  .local {
    color: var(--sky);
  }
  .actions {
    margin-top: calc(1 * var(--u));
    align-items: center;
    animation: arrive 0.5s 0.5s var(--spring) backwards;
  }
</style>
