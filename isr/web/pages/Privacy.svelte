<script lang="ts">
  import Privacy from "../../../src/lib/components/Privacy.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Privacy — src/routes/privacy/+page.svelte (+page.server.ts gave `policy`)
  let { lang, page, slug, t, version, head, p } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <Privacy {p} />
</Shell>
