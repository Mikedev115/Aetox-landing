<script lang="ts">
  import FeaturesPage from "../../../src/lib/components/pages/FeaturesPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Features — src/routes/features/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <FeaturesPage {t} {lang} />
</Shell>
