<script lang="ts">
  import WorkPage from "../../../src/lib/components/pages/WorkPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Work — src/routes/work/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <WorkPage {t} {lang} />
</Shell>
