<script lang="ts">
  import type { Dict } from "#lib/i18n/index.ts";
  import GetButton from "#lib/components/ui/GetButton.svelte";
  import Reveal from "#lib/components/ui/Reveal.svelte";

  // Words and one button, no screenshot — the close of every page, the way the
  // big product sites end theirs (Linear, Cursor, Claude).
  let { t }: { t: Dict["cta"] } = $props();
</script>

<section id="get">
  <div class="wrap">
    <Reveal className="banner">
      <div class="copy">
        <h2>{t.h2}</h2><p>{t.p}</p>
        <GetButton trail="chev" />
      </div>
    </Reveal>
  </div>
</section>
