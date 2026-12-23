<script lang="ts" module>
  import type { Snippet } from "svelte";

  /** `light` is the same picture in the app's light theme; without it one picture
   *  serves both. `video` turns the still into its poster: a muted loop that plays
   *  on its own, again with a take per theme. */
  export type Shot = {
    src: string;
    light?: string;
    alt: string;
    width: number;
    height: number;
    eager?: boolean;
    video?: { src: string; light: string };
  };
</script>

<script lang="ts">
  import { openLightbox } from "#lib/lightbox.svelte.ts";
  import { theme } from "#lib/theme.svelte.ts";

  /**
   * The app, in a window. Every screenshot on the page sits in the same frame,
   * and clicking one opens it in the lightbox. Pass `href` to make the frame a
   * link instead (used for the video card); pass neither for a frame that only
   * holds children. A shot with `video` plays in place and opens nothing.
   */
  let {
    addr,
    shot,
    href,
    children,
    className = "",
    style,
  }: { addr?: string; shot?: Shot; href?: string; children?: Snippet; className?: string; style?: string } = $props();

  // A binding target only: nothing reads it in markup, so it stays a plain
  // variable and $effect reads it once when the element is there.
  let vid: HTMLVideoElement | undefined = $state(undefined);
  const cls = $derived(["frame", className].filter(Boolean).join(" "));

  // A clip and its poster are the heaviest thing on a page that holds one
  // (1–2 MB a clip, which was most of a page's first load),
  // and the frame sits screens below the fold. The address is handed to the
  // element only once the frame is within 600px of the viewport (about what a
  // scroll covers in half a second, so the still is there before the frame is
  // seen), and the loop stops again when the frame leaves.
  let armed = $state(false);
  let inView = $state(false);
  // the take in the theme on screen: only read once the frame is armed, in the browser
  const isLight = $derived(theme.name === "light");

  $effect(() => {
    const el = vid;
    if (!el) return;
    const io = new IntersectionObserver(
      ([en]) => {
        inView = en.isIntersecting;
        if (en.isIntersecting) armed = true;
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  });

  // a loop is motion: under reduced motion the poster frame stays still
  $effect(() => {
    const el = vid;
    void isLight; // a new address starts paused: play it again after the theme flips
    if (!el || !armed) return;
    if (inView && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else el.pause();
  });
</script>

{#snippet chromeBar()}
  <div class="chrome" aria-hidden="true"><i></i><i></i><i></i>{#if addr}<span class="addr">{addr}</span>{/if}</div>
{/snippet}

{#snippet media()}
  {#if shot?.video}
    <video
      bind:this={vid}
      src={armed ? (isLight ? shot.video.light : shot.video.src) : undefined}
      poster={armed ? (isLight && shot.light ? shot.light : shot.src) : undefined}
      width={shot.width}
      height={shot.height}
      aria-label={shot.alt}
      muted
      loop
      playsinline
      preload="none"></video>
  {:else if shot}
    {#each shot.light ? [shot.src, shot.light] : [shot.src] as src, i (src)}
      <img
        class={shot.light ? (i ? "on-light" : "on-dark") : undefined}
        {src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        decoding="async"
        loading={shot.eager ? "eager" : "lazy"}
        fetchpriority={shot.eager ? "high" : undefined} />
    {/each}
  {/if}
{/snippet}

{#if href}
  <a class={cls} {href} target="_blank" rel="noopener" {style}>{@render chromeBar()}{@render media()}{@render children?.()}</a>
{:else if shot && !shot.video}
  <button type="button" class="shot {cls}" {style} onclick={() => openLightbox(isLight && shot.light ? shot.light : shot.src, shot.alt)}>
    {@render chromeBar()}{@render media()}{@render children?.()}
  </button>
{:else}
  <div class={cls} {style}>{@render chromeBar()}{@render media()}{@render children?.()}</div>
{/if}
