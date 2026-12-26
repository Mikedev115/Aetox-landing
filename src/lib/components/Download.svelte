<script lang="ts">
  import type { Dict } from "#lib/i18n/index.ts";
  import { NUMBERS } from "#lib/numbers.ts";
  import { APP_SETUP_URL, CLI_MAC_URL, CLI_SETUP_URL, LINUX_TARBALL_URL, macDmgUrl, RELEASES, STORE_URL } from "#lib/site.ts";
  import OsIcon from "#lib/components/ui/OsIcon.svelte";
  import Pill from "#lib/components/ui/Pill.svelte";
  import Reveal from "#lib/components/ui/Reveal.svelte";
  import Rich from "#lib/components/ui/Rich.svelte";
  import WingetCmd from "#lib/components/ui/WingetCmd.svelte";

  // The body of /download/. Values for the three facts: the version is read at
  // build time (lib/version.ts), the installer size is in lib/numbers.ts, and
  // the labels come from the dictionary.
  let { t, version }: { t: Dict["pages"]["download"]; version: string } = $props();

  const values = $derived([`v${version}`, `${NUMBERS.INSTALLER_MB} MB`, "3"]);

  // The three systems carry the same card. Windows has a second way in (the
  // Store), Linux too (the .deb, whose name carries the version).
  const cards = $derived([
    { id: "windows", os: "windows", c: t.os.windows, href: APP_SETUP_URL, button: t.setup, alt: { label: t.store, href: STORE_URL } },
    { id: "mac", os: "macos", c: t.os.macos, href: macDmgUrl(version), button: t.os.macos.button, alt: null },
    { id: "linux", os: "linux", c: t.os.linux, href: LINUX_TARBALL_URL, button: t.os.linux.button, alt: { label: t.os.linux.deb, href: RELEASES } },
  ] as const);
</script>

<div class="wrap">
  <div class="three os-cards">
    {#each cards as card (card.id)}
      <article class="scard os-card">
        <span id={card.id} class="anchor"></span>
        <h2><OsIcon name={card.os} />{card.c.title}</h2>
        <Rich text={card.c.body} />
        <div class="os-get">
          <Pill href={card.href}>{card.button}</Pill>
          {#if card.alt}<Pill variant="ghost" trail="arrow" href={card.alt.href}>{card.alt.label}</Pill>{/if}
        </div>
        <Rich className="os-note" text={card.c.note} />
      </article>
    {/each}
  </div>
</div>
<section>
  <div class="wrap">
    <div class="kpis three-up">
      {#each t.facts as f, i (f.k)}
        <Reveal className="kpi"><b>{values[i]}</b><div class="k">{f.k}</div><div class="s">{f.s}</div></Reveal>
      {/each}
    </div>
    <h2 class="ways-title">{t.waysTitle}</h2>
    <div class="dl-cmd"><WingetCmd t={t} /></div>
    <div class="three ways">
      {#each t.ways as w (w.title)}
        <Reveal as="article" className="scard">
          <h3>{w.title}</h3>
          <Rich text={w.body} />
        </Reveal>
      {/each}
    </div>
    <Reveal className="scard uninstall"><h3>{t.oneChannel.title}</h3><p>{t.oneChannel.body}</p></Reveal>
    <Reveal className="scard uninstall">
      <span id="cli" class="anchor"></span>
      <h3>{t.cli.title}</h3>
      <Rich text={t.cli.body} />
      <div class="cli-get">
        <Pill variant="ghost" trail="arrow" href={CLI_SETUP_URL}>{t.cli.button}</Pill>
        <Pill variant="ghost" trail="arrow" href={CLI_MAC_URL}>{t.cli.buttonMac}</Pill>
      </div>
      <Rich className="cli-note" text={t.cli.note} />
    </Reveal>
    <Reveal className="scard uninstall"><h3>{t.uninstallTitle}</h3><Rich text={t.uninstallBody} /></Reveal>
  </div>
</section>
