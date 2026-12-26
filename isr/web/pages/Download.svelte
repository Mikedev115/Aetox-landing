<script lang="ts">
  import DownloadPage from "../../../src/lib/components/pages/DownloadPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Download — src/routes/download/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <DownloadPage {t} {lang} {version} />
</Shell>
