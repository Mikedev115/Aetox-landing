<script lang="ts">
  import SafetyPage from "../../../src/lib/components/pages/SafetyPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Safety — src/routes/safety/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <SafetyPage {t} {lang} />
</Shell>
