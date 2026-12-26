<script lang="ts">
  import FaqPage from "../../../src/lib/components/pages/FaqPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Faq — src/routes/faq/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <FaqPage {t} />
</Shell>
