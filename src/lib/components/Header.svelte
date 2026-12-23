<script lang="ts">
  import { beforeNavigate } from "$app/navigation";
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { LANG_CODE, LANG_LABEL, LANGS, LANG_TAG } from "#lib/i18n/index.ts";
  import { GITHUB, RELEASES, pagePath, type PageKey } from "#lib/site.ts";
  import Pill from "#lib/components/ui/Pill.svelte";
  import ThemeToggle from "#lib/components/ThemeToggle.svelte";

  // The top bar is the same on every page. Each entry is a page of its own —
  // no in-page anchors — and the one we are on is marked. The policy is not in
  // the bar; it lives in the footer with the other policies. The current release is
  // a badge beside the name, linking to its notes; the sentence that used to run
  // under the bar is the badge's label.
  let {
    t,
    lang,
    page,
    version,
    suffix = "",
  }: { t: Dict["nav"]; lang: Lang; page: PageKey; version: string; suffix?: string } = $props();

  // Three things open here: the page list (a button under 1080px), the group
  // inside it, and the languages. None of them outlives the reason it was opened:
  // going to a page, pressing anywhere else, Escape, tabbing out, scrolling on or
  // changing the layout closes it, and opening one closes the others.
  let open = $state(false);
  let uses = $state(false);
  let langs = $state(false);
  let bar: HTMLElement, list: HTMLElement, menuBtn: HTMLButtonElement;
  let usesEl: HTMLDetailsElement, langEl: HTMLDetailsElement;

  const closeAll = () => (open = uses = langs = false);
  beforeNavigate(closeAll);

  function onpointerdown(e: PointerEvent) {
    const at = e.target as Node;
    if (!langEl.contains(at)) langs = false;
    if (!list.contains(at) && !menuBtn.contains(at)) open = uses = false;
    else if (!open && !usesEl.contains(at)) uses = false;
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key !== "Escape" || !(open || uses || langs)) return;
    // back to the control that opened it, or the focus is lost with the menu
    const back = langs ? langEl.querySelector("summary") : open ? menuBtn : usesEl.querySelector("summary");
    closeAll();
    back?.focus();
  }

  // Focus moved on, to another control in the bar or to the page. No relatedTarget means it went nowhere
  // (a press on plain text, another window), which the press handler already covers.
  function onfocusout(e: FocusEvent) {
    const to = e.relatedTarget as Node | null;
    if (!to) return;
    if (!bar.contains(to)) return closeAll();
    if (!langEl.contains(to)) langs = false;
    if (!open && !usesEl.contains(to)) uses = false;
  }

  // Where the page stood when something opened: reading on from there closes it.
  let from = 0;
  $effect(() => {
    if (open || uses || langs) from = scrollY;
  });
  function onscroll() {
    if ((open || uses || langs) && Math.abs(scrollY - from) > 48) closeAll();
  }

  $effect(() => {
    const wide = matchMedia("(min-width: 1081px)");
    wide.addEventListener("change", closeAll);
    return () => wide.removeEventListener("change", closeAll);
  });

  const others = $derived(LANGS.filter((l) => l !== lang));
  const links = $derived<[PageKey, string][]>([
    ["home", t.overview],
    ["docs", t.docs],
    ["faq", t.faq],
  ]);
  const isUsesPage = $derived(["features", "pricing", "safety", "work"].includes(page));
</script>

<svelte:window {onpointerdown} {onkeydown} {onscroll} />

<header class:menu-open={open} bind:this={bar} {onfocusout}>
  <div class="wrap"><div class="bar">
    <a class="lockup" href={pagePath(lang)} aria-label={t.backToTop}>
      <svg class="mark" aria-hidden="true"><use href="#logoA" /></svg><span>Aetox harness</span>
    </a>
    <a class="release" href={RELEASES} aria-label="{t.announceBefore}{version}{t.announceAfter}" title="{t.announceBefore}{version}{t.announceAfter}">v{version}</a>
    <!-- a link to the page we are on, or out of the site, navigates nothing here:
         the press itself closes the list -->
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
    <nav id="nav" class="primary" class:open aria-label="Main" bind:this={list} onclick={(e) => (e.target as Element).closest("a") && closeAll()}>
      {#each links.slice(0, 1) as [key, label] (key)}
        <a href={pagePath(lang, key)} aria-current={key === page ? "page" : undefined}>{label}</a>
      {/each}
      <details class="nav-group" class:current={isUsesPage} bind:open={uses} bind:this={usesEl}>
        <summary>{t.uses}</summary>
        <div class="nav-flyout">
          <a href={pagePath(lang, "features")} aria-current={page === "features" ? "page" : undefined}>{t.allUses}</a>
          <a href={pagePath(lang, "pricing")} aria-current={page === "pricing" ? "page" : undefined}>{t.pricing}</a>
          <a href={pagePath(lang, "work")} aria-current={page === "work" ? "page" : undefined}>{t.work}</a>
          <a href={pagePath(lang, "safety")} aria-current={page === "safety" ? "page" : undefined}>{t.safety}</a>
        </div>
      </details>
      {#each links.slice(1) as [key, label] (key)}
        <a href={pagePath(lang, key)} aria-current={key === page ? "page" : undefined}>{label}</a>
      {/each}
      <a href={pagePath(lang, "supporters")} aria-current={page === "supporters" ? "page" : undefined}>{t.supporters}</a>
      <a href={GITHUB}>GitHub</a>
    </nav>
    <div class="tools">
      <details class="lang-menu" bind:open={langs} bind:this={langEl}>
        <summary class="icon-btn" title={t.langTitle} aria-label={t.langTitle}>{LANG_CODE[lang]}</summary>
        <div class="nav-flyout">
          {#each others as l (l)}
            <a href={`${pagePath(l, page)}${suffix}`} lang={LANG_TAG[l]} hreflang={LANG_TAG[l]}>
              <span>{LANG_LABEL[l]}</span><span class="code">{LANG_CODE[l]}</span>
            </a>
          {/each}
        </div>
      </details>
      <ThemeToggle label={t.theme} />
      <Pill href={pagePath(lang, "download")} className="sm" aria-current={page === "download" ? "page" : undefined}>{t.download}</Pill>
      <button
        bind:this={menuBtn}
        class="icon-btn menu-btn"
        type="button"
        aria-label={t.menu}
        aria-controls="nav"
        aria-expanded={open}
        onclick={() => {
          open = !open;
          uses = langs = false;
        }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"
          >{#if open}<path d="M6 6l12 12M18 6L6 18" />{:else}<path d="M4 7h16M4 12h16M4 17h16" />{/if}</svg
        >
      </button>
    </div>
  </div></div>
</header>
