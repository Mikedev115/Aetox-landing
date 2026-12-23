<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { APP_SETUP_URL, pagePath } from "#lib/site.ts";
  import Pill from "#lib/components/ui/Pill.svelte";

  // The home page's last block: the safety promise and the download.
  let { t, lang }: { t: Dict["close"]; lang: Lang } = $props();
</script>

<section id="get" class="home-end">
  <div class="wrap">
    <!-- phrase by phrase: Thai puts its spaces between phrases, and the browser
         would otherwise break "คีย์ของคุณ" in half -->
    <h2>{#each t.h2.split(" ") as phrase, i (i)}{i ? " " : ""}<span>{phrase}</span>{/each}</h2>
    <p>{t.p}</p>
    <div class="cta">
      <Pill className="lg" href={APP_SETUP_URL}>{t.btn}</Pill>
      <Pill className="lg" variant="soft" href={pagePath(lang, "safety")}>{t.safety}</Pill>
    </div>
    <p class="fine"><a class="u" href={pagePath(lang, "download")}>{t.ways}</a></p>
  </div>
</section>
