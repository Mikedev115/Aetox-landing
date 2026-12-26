<script lang="ts" module>
  // Text to read: only the header, the search, the copy button and the dialogs
  // get a script, see shims/islands.js.
  export const islands = true;
</script>

<script lang="ts">
  import DocsHome from "../../../src/lib/components/docs/DocsHome.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Docs — the section index, src/routes/docs/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head} still>
  <DocsHome {lang} />
</Shell>
