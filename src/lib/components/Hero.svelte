<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { APP_SETUP_URL, pagePath } from "#lib/site.ts";
  import AppStage from "#lib/components/AppStage.svelte";
  import HeroLight from "#lib/components/ui/HeroLight.svelte";
  import OsIcon from "#lib/components/ui/OsIcon.svelte";
  import Pill from "#lib/components/ui/Pill.svelte";

  // One line, two buttons, and the app itself inside the first screen.
  let { t, stage, lang }: { t: Dict["hero"]; stage: Dict["home"]["stage"]; lang: Lang } = $props();
</script>

<div class="hero">
  <HeroLight />
  <div class="wrap">
    <h1>{t.h1}</h1>
    <p class="lede">{t.lede}</p>
    <div class="cta">
      <Pill className="lg" href={APP_SETUP_URL}>{t.download}</Pill>
      <Pill className="lg" variant="soft" href={pagePath(lang, "download")}>{t.other}</Pill>
    </div>
    <!-- The two systems with a desktop app, as a mark each: a single logo alone
         does not say which Windows, and screen readers get only a label. -->
    <p class="hero-os">
      <a href={APP_SETUP_URL} aria-label={t.osWinAria}>
        <OsIcon name="windows" />{t.osWin}
      </a>
      <span class="sep" aria-hidden="true"></span>
      <a href={`${pagePath(lang, "download")}#linux`} aria-label={t.osLinuxAria}>
        <OsIcon name="linux" />{t.osLinux} <em>{t.osBeta}</em>
      </a>
      <span class="sep" aria-hidden="true"></span>
      <span class="size">{t.size}</span>
    </p>
    <AppStage t={stage} {lang} />
  </div>
</div>
