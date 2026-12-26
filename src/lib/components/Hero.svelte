<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { pagePath } from "#lib/site.ts";
  import { visitor } from "#lib/os.svelte.ts";
  import GetButton from "#lib/components/ui/GetButton.svelte";
  import AppStage from "#lib/components/AppStage.svelte";
  import HeroLight from "#lib/components/ui/HeroLight.svelte";
  import OsIcon from "#lib/components/ui/OsIcon.svelte";
  import Pill from "#lib/components/ui/Pill.svelte";

  // One line, two buttons, and the app itself inside the first screen.
  let { t, stage, lang }: { t: Dict["hero"]; stage: Dict["home"]["stage"]; lang: Lang } = $props();

  // The size beside the marks is the file the button fetches. The Linux tarball
  // has no measured size here, so it says nothing.
  const size = $derived(visitor.os === "windows" ? t.size : visitor.os === "macos" ? t.sizeMac : "");
  const anchor = (id: string) => `${pagePath(lang, "download")}#${id}`;
</script>

<div class="hero">
  <HeroLight />
  <div class="wrap">
    <h1>{t.h1}</h1>
    <p class="lede">{t.lede}</p>
    <div class="cta">
      <GetButton className="lg" />
      <Pill className="lg" variant="soft" href={pagePath(lang, "download")}>{t.other}</Pill>
    </div>
    <!-- The three systems with a desktop app, as a mark each, the same size. -->
    <p class="hero-os">
      <span class="marks">
        <a href={anchor("windows")} aria-label={t.osWinAria}><OsIcon name="windows" />{t.osWin}</a>
        <a href={anchor("mac")} aria-label={t.osMacAria}><OsIcon name="macos" />{t.osMac}</a>
        <a href={anchor("linux")} aria-label={t.osLinuxAria}><OsIcon name="linux" />{t.osLinux}</a>
      </span>
      {#if size}
        <span class="sep" aria-hidden="true"></span>
        <span class="size">{size}</span>
      {/if}
    </p>
    <AppStage t={stage} {lang} />
  </div>
</div>
