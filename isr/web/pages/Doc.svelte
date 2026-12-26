<script lang="ts" module>
  // Text to read: only the header, the search, the copy button and the dialogs
  // get a script, see shims/islands.js.
  export const islands = true;
</script>

<script lang="ts">
  import DocsShell from "../../../src/lib/components/docs/DocsShell.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Doc — one docs page, src/routes/docs/[slug]/+page.svelte
  let { lang, page, slug, t, version, head, doc } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head} still>
  <DocsShell {lang} {doc} />
</Shell>
