<script lang="ts">
  import { onMount } from "svelte";
  import { enliven } from "../../src/lib/motion.svelte.ts";
  import { forOs } from "../../src/lib/os.ts";
  import { readVisitorOs, visitor } from "../../src/lib/os.svelte.ts";
  import { followTheme } from "../../src/lib/theme.svelte.ts";

  // What src/routes/+layout.svelte does once a page is in the browser: follow the
  // theme, find out the visitor's system, and start what moves on scroll. There is
  // no client-side router here, so once is enough.
  //
  // `still`: the page is made of islands, so its text is plain HTML and cannot
  // follow `visitor.os` by itself.
  let { still = false }: { still?: boolean } = $props();

  // the elements whose whole text goes through forOs() in Blocks.svelte and Rich.svelte
  const TEXTS = ".docs-p, .docs-art li > span:not(.n), .docs-art li > div > span, .docs-cmd .h > span, .docs-note > p, .docs-table td > span, .docs-card > span:not(.go), .docs-dl dd > span, .docs-art pre > code";

  function translate() {
    for (const el of document.querySelectorAll(TEXTS)) {
      // names another system already: forOs() leaves the whole text as it is
      const text = el.textContent ?? "";
      if (forOs(text, visitor.os) === text) continue;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        node.data = forOs(node.data, visitor.os);
      }
    }
  }

  onMount(() => {
    const follow = followTheme();
    readVisitorOs();
    if (still && visitor.os !== "windows") translate();
    const calm = enliven();
    return () => {
      follow();
      calm();
    };
  });
</script>
