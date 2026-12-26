<script lang="ts">
  import { page } from "$app/state";
  import type { Dict } from "#lib/i18n/index.ts";
  import { APP_SETUP_URL, LINUX_TARBALL_URL, macDmgUrl } from "#lib/site.ts";
  import { visitor } from "#lib/os.svelte.ts";
  import Pill from "#lib/components/ui/Pill.svelte";

  // The one download button of the home page and the page closes: it follows
  // the visitor's system, and is the Windows installer until that is known.
  let { className = "", trail }: { className?: string; trail?: "chev" } = $props();

  const get = $derived((page.data.t as Dict).get);
  const href = $derived(
    { windows: APP_SETUP_URL, macos: macDmgUrl(page.data.version as string), linux: LINUX_TARBALL_URL }[visitor.os],
  );
</script>

<Pill {className} {trail} {href}>{get[visitor.os]}</Pill>
