<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import Hero from "#lib/components/Hero.svelte";
  import Bento from "#lib/components/Bento.svelte";
  import Network from "#lib/components/Network.svelte";
  import Areas from "#lib/components/Areas.svelte";
  import HomeClose from "#lib/components/HomeClose.svelte";

  // The home page: the line with the app working under it, what it does in six
  // cards, the field of models and tools it drives, a door to each area, and the
  // download. Everything longer (why the
  // harness helps, documents, models, modes, teams, the proof wall) is on /features/.
  let { t, lang }: { t: Dict; lang: Lang } = $props();
</script>

<Hero t={t.hero} stage={t.home.stage} {lang} />
<Bento t={t.home} {lang} />
<Network t={t.network} />
<Areas t={t.areas} {lang} />
<HomeClose t={t.close} {lang} />
