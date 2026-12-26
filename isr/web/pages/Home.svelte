<script lang="ts">
  import Landing from "../../../src/lib/components/Landing.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Home — src/routes/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <Landing {t} {lang} />
</Shell>
