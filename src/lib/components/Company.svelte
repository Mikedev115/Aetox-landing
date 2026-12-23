<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { appShot } from "#lib/site.ts";
  import Frame from "#lib/components/ui/Frame.svelte";
  import Reveal from "#lib/components/ui/Reveal.svelte";

  // The assistant's team side: the app's team room (its own capture, the one the
  // home page's stage shows), the chain an order travels down, and what each
  // rung does. The 3D company room this section used to film left the app on
  // 9 Dec 2026.
  let { t, lang }: { t: Dict["company"]; lang: Lang } = $props();
</script>

<section class="company" id="company">
  <div class="wrap">
    <p class="eyebrow">{t.kick}</p>
    <Reveal as="h2" className="sec-title">{t.h2}</Reveal>
    <Reveal as="p" className="sec-sub">{t.p}</Reveal>
    <div class="co-chain">
      {#each t.chain as c, i (c)}
        {#if i > 0}<i aria-hidden="true">→</i>{/if}<span class:on={i === 0}>{c}</span>
      {/each}
    </div>
    <Frame shot={{ ...appShot("app-team", lang), alt: t.alt, width: 2400, height: 1433 }} className="bare" />
    <div class="three co-pillars">
      {#each t.pillars as p (p.title)}<div class="scard"><h3>{p.title}</h3><p>{p.body}</p></div>{/each}
    </div>
  </div>
</section>
