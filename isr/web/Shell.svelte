<script lang="ts">
  import "../../src/app.css";
  import type { Snippet } from "svelte";
  import { page as state } from "$app/state";
  import Header from "../../src/lib/components/Header.svelte";
  import Footer from "../../src/lib/components/Footer.svelte";
  import Lightbox from "../../src/lib/components/dialogs/Lightbox.svelte";
  import ProviderDialog from "../../src/lib/components/dialogs/ProviderDialog.svelte";
  import Alive from "./Alive.svelte?island";
  import type { Dict, Lang } from "../../src/lib/i18n/index.ts";
  import type { Head } from "../../src/lib/head.ts";
  import type { PageKey } from "../../src/lib/site.ts";

  // The svelte-isr stand-in for src/routes/+layout.svelte: the same header,
  // footer and dialogs around every page. svelte-isr has no layout file, so each
  // page wraps itself in this. What the layout does in the browser is in Alive.
  let {
    lang,
    page,
    slug = undefined,
    t,
    version,
    head,
    still = false,
    children,
  }: {
    lang: Lang;
    page: PageKey;
    slug?: string;
    t: Dict;
    version: string;
    head: Head | null;
    /** The page has `export const islands = true`. */
    still?: boolean;
    children?: Snippet;
  } = $props();

  // before anything below renders: GetButton reads page.data
  // svelte-ignore state_referenced_locally
  Object.assign(state.data, { t, version });

  const suffix = $derived(slug ? `${slug}/` : "");
  const mainClass = $derived(page === "privacy" ? "doc" : undefined);
</script>

<svelte:head>
  {#if head}
    <title>{head.title}</title>
    <meta name="description" content={head.description} />
    <link rel="canonical" href={head.canonical} />
    {#each head.alternates as alt (alt.hreflang)}
      <link rel="alternate" hreflang={alt.hreflang} href={alt.href} />
    {/each}
    <meta name="theme-color" content={head.themeColor} />
    <meta property="og:type" content={head.ogType} />
    <meta property="og:site_name" content="Aetox" />
    <meta property="og:locale" content={head.locale} />
    <meta property="og:url" content={head.canonical} />
    <meta property="og:title" content={head.title} />
    <meta property="og:description" content={head.ogDescription} />
    <meta property="og:image" content={head.image} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={head.imageAlt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={head.title} />
    <meta name="twitter:description" content={head.ogDescription} />
    <meta name="twitter:image" content={head.image} />
  {/if}
</svelte:head>

<Header t={t.nav} {lang} {page} {version} {suffix} />
<main class={mainClass}>
  {@render children?.()}
</main>
<Footer t={t.footer} nav={t.nav} {lang} {page} {suffix} />
<ProviderDialog t={t.providers} />
<Lightbox label={t.lightbox.label} close={t.lightbox.close} />
<Alive {still} />
