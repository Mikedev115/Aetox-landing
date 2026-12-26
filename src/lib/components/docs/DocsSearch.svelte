<script lang="ts">
  import { beforeNavigate, goto } from "$app/navigation";
  import type { DocsUI } from "#lib/docs/index.ts";
  import { forOs } from "#lib/os.ts";
  import { visitor } from "#lib/os.svelte.ts";

  // ⌘K, the way every set of docs people already read works. The index is built
  // from the same pages the sidebar draws, so it can never list a page that does
  // not exist, and the search itself is a plain substring match — twenty pages
  // do not need an index file fetched from anywhere.
  type Item = { slug: string; title: string; sub: string; group: string; headings: string[] };

  let { t, items, base }: { t: DocsUI; items: Item[]; base: string } = $props();

  let open = $state(false);
  let q = $state("");
  let active = $state(0);
  let input: HTMLInputElement | undefined = $state();
  let ref: HTMLDialogElement;

  const results = $derived.by(() => {
    const term = q.trim().toLowerCase();
    if (!term) return items;
    // the slug counts: it is the page's plain English name ("cli"), which a
    // translated title does not carry. Pages called by the term come first.
    const named = (i: Item) => `${i.slug} ${i.title}`.toLowerCase().includes(term);
    return items
      .filter((i) => named(i) || [i.sub, i.group, ...i.headings].join(" ").toLowerCase().includes(term))
      .sort((a, b) => Number(named(b)) - Number(named(a)));
  });

  function onKeydown(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      active = Math.min(active + 1, results.length - 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      active = Math.max(active - 1, 0);
    } else if (e.key === "Enter") {
      const hit = results[active];
      if (hit) go(`${base}${hit.slug}/`);
      return;
    } else return;
    // the marked row may be past the list's edge
    requestAnimationFrame(() => ref.querySelector("a.on")?.scrollIntoView({ block: "nearest" }));
  }

  // The palette lives in the docs' side column, which stays from page to page, so
  // it has to be told that its job is done — also when the hit is this very page.
  function go(href: string) {
    open = false;
    goto(href);
  }
  beforeNavigate(() => {
    open = false;
  });

  // ⌘K anywhere on the page toggles it; the dialog handles Escape and backdrop.
  $effect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open = !open;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // A native <dialog> is shown modally so it lives in the top layer: the docs
  // sidebar is sticky, which makes a stacking context a z-indexed overlay inside
  // it could never escape, and the cards under it painted over the palette.
  // Opening starts from an empty box with the first hit marked, and the page
  // behind it does not scroll while it is open.
  $effect(() => {
    if (!ref) return;
    if (!open) {
      if (ref.open) ref.close();
      return;
    }
    if (!ref.open) ref.showModal();
    q = "";
    active = 0;
    input?.focus();
  });
</script>

<button type="button" class="docs-search" onclick={() => (open = true)} aria-label={t.search}>
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.6-3.6" />
  </svg>
  <span>{t.search}</span>
  <kbd>{forOs(t.searchHint, visitor.os)}</kbd>
</button>

<!-- The dialog closes on Escape, on the browser's close event and on a click
     on the backdrop (which targets the dialog itself). -->
<dialog
  class="docs-pal"
  bind:this={ref}
  aria-label={t.search}
  onclick={(e) => e.target === e.currentTarget && (open = false)}
  onclose={() => (open = false)}
>
  <input
    bind:this={input}
    type="search"
    bind:value={q}
    placeholder={t.searchPlaceholder}
    aria-label={t.searchPlaceholder}
    oninput={() => (active = 0)}
    onkeydown={onKeydown}
  />
  {#if results.length}
    <ul>
      {#each results as r, i (r.slug)}
        <li>
          <a href={`${base}${r.slug}/`} class:on={i === active} onclick={() => (open = false)} onmouseenter={() => (active = i)}>
            <b>{r.title}</b>
            <span>{r.group}</span>
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="empty">{t.searchEmpty}</p>
  {/if}
</dialog>
