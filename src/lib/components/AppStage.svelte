<script lang="ts" module>
  // The app on a stage, working: one tab per job, each a real take from the
  // capture studio in both of the app's themes (README, "ภาพและวิดีโอ"). In the
  // order of the dictionary's home.stage.tabs. Files, per <en|th> and <dark|light>:
  // app-<name>-….mp4 is the job from the request to the result, app-<name>-….webp
  // the finished screen — what shows before the clip is ready, and all that shows
  // under reduced motion, data saver, or without script.
  const SHOTS = ["web", "code", "team", "video"] as const;
  const THEMES = ["dark", "light"] as const;
</script>

<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { asset, assetLang } from "#lib/site.ts";
  import { theme } from "#lib/theme.svelte.ts";
  import { motion, onScreen, reducedMotion, toggleStill } from "#lib/motion.svelte.ts";

  let { t, lang }: { t: Dict["home"]["stage"]; lang: Lang } = $props();

  let active = $state(0);
  let tabs: HTMLButtonElement[] = $state([]);
  let vids: (HTMLVideoElement | null)[] = $state([]);
  let view: HTMLDivElement;

  let canPlay = $state(false); // decided in the browser
  let seen = $state(false);
  let auto = $state(true); // the tabs walk on by themselves until someone picks one
  let ready = $state([false, false, false, false]); // this tab's clip has a frame to show
  let progress = $state(0);
  // a tab's files are asked for when it is on, or about to be
  let warm = $state([true, false, false, false]);

  const file = (name: string, ext: string, th: string) => asset(`app-${name}-${assetLang(lang)}-${th}.${ext}`);

  $effect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    canPlay = !reducedMotion() && !saver;
    return onScreen(view, (on) => (seen = on), 0.2);
  });

  // Only the open tab's clip runs, and only while the stage is on screen.
  $effect(() => {
    void theme.name; // the other theme is another file: it has to be started again
    const go = canPlay && seen && !motion.still;
    vids.forEach((v, i) => {
      if (!v) return;
      if (i === active && go) v.play().catch(() => {});
      else v.pause();
    });
  });

  function open(i: number) {
    if (i === active) return;
    active = i;
    progress = 0;
    warm[i] = true;
    const v = vids[i];
    if (v) v.currentTime = 0;
    // the row scrolls sideways on a phone; keep the open tab whole without moving the page
    const row = tabs[i].parentElement!;
    row.scrollTo({ left: tabs[i].offsetLeft - (row.clientWidth - tabs[i].offsetWidth) / 2, behavior: canPlay ? "smooth" : "auto" });
  }

  // Roving tabindex, selection follows focus.
  function pick(i: number, focus = false) {
    auto = false;
    open((i + SHOTS.length) % SHOTS.length);
    if (focus) tabs[active].focus({ preventScroll: true });
  }

  function onkeydown(e: KeyboardEvent) {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: SHOTS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to, true);
  }

  function tick(i: number, v: HTMLVideoElement) {
    if (i !== active || !v.duration) return;
    progress = v.currentTime / v.duration;
    // fetch the next clip while this one plays, so the change has no gap
    if (auto && progress > 0.4) warm[(i + 1) % SHOTS.length] = true;
  }

  function ended(i: number, v: HTMLVideoElement) {
    if (i !== active) return;
    if (auto) open((i + 1) % SHOTS.length);
    else {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }
</script>

<div class="stage-app">
  <div class="stage-bar">
    <div class="stage-tabs" role="tablist" aria-label={t.label}>
      {#each t.tabs as tab, i (tab.k)}
        <button
          bind:this={tabs[i]}
          type="button"
          role="tab"
          id="stage-tab-{i}"
          aria-selected={i === active}
          tabindex={i === active ? 0 : -1}
          style:--p={i === active && canPlay ? progress : 1}
          onclick={() => pick(i)}
          {onkeydown}>{tab.k}</button>
      {/each}
    </div>
    {#if canPlay}
      <button type="button" class="icon-btn stage-still" aria-label={motion.still ? t.play : t.pause} title={motion.still ? t.play : t.pause} onclick={toggleStill}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"
          >{#if motion.still}<path d="M8 5.5v13l11-6.5z" />{:else}<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />{/if}</svg>
      </button>
    {/if}
  </div>
  <div class="stage-view" bind:this={view}>
    {#each SHOTS as name, i (name)}
      <div class="stage-pane" class:on={i === active} role="tabpanel" aria-labelledby="stage-tab-{i}">
        {#if warm[i]}
          {#each THEMES as th (th)}
            <!-- lazy also keeps the other theme's picture from loading: a box that is
                 not displayed never comes near the viewport -->
            <img
              class="on-{th}"
              class:at-right={name === "team" || name === "video"}
              src={file(name, "webp", th)}
              alt={t.tabs[i].alt}
              width="2400"
              height="1433"
              loading="lazy"
              decoding="async"
              fetchpriority={i === 0 ? "high" : undefined} />
          {/each}
          {#if canPlay}
            <video
              bind:this={vids[i]}
              class:on={ready[i]}
              class:at-right={name === "team" || name === "video"}
              src={file(name, "mp4", theme.name)}
              width="1920"
              height="1146"
              aria-hidden="true"
              tabindex="-1"
              muted
              playsinline
              preload="auto"
              onloadeddata={() => (ready[i] = true)}
              onemptied={() => (ready[i] = false)}
              ontimeupdate={(e) => tick(i, e.currentTarget)}
              onended={(e) => ended(i, e.currentTarget)}></video>
          {/if}
        {/if}
      </div>
    {/each}
  </div>
  <p class="stage-note">{t.note}</p>
</div>
