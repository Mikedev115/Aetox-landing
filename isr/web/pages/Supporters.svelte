<script lang="ts">
  import SupportersPage from "../../../src/lib/components/pages/SupportersPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Supporters — src/routes/supporters/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <SupportersPage {t} {lang} />
</Shell>
