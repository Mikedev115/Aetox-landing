<script lang="ts">
  import type { Dict, Lang } from "#lib/i18n/index.ts";
  import { CODING_SECURE, NUMBERS } from "#lib/numbers.ts";
  import { asset, pagePath } from "#lib/site.ts";
  import { openProviders } from "#lib/providers.ts";
  import { countUp, motion, onScreen, reducedMotion } from "#lib/motion.svelte.ts";
  import { ROWS, VS_CODE_MB } from "#lib/components/Weight.svelte";
  import Reveal from "#lib/components/ui/Reveal.svelte";
  import Rich from "#lib/components/ui/Rich.svelte";

  // What Aetox does, one card each, each card one claim with its own evidence
  // and a door to the page that tells it in full. Numbers come from lib/numbers.ts
  // and the disk rows from the full chart on /pricing/, so neither is typed twice.
  // Every card moves in the way of what it says: the score counts up, the job is
  // passed along the team, the pages are dealt, the words are spoken.
  let { t, lang }: { t: Dict["home"]; lang: Lang } = $props();

  const LOGOS = [
    ["openai", "anthropic", "gemini", "deepseek", "qwen", "kimi", "copilot"],
    ["mistral", "xai", "groq", "meta", "minimax", "zai", "openrouter"],
    ["ollama", "lmstudio", "nvidia", "opencode", "kilo", "xiaomi", "modelscope"],
  ];
  const PAGES = ["doc-th", "doc-en", "doc-zh"];
  const disk = ROWS.filter((r) => ["Aetox", "Cursor", "VS Code"].includes(r.name));
  const times = String(Math.round(VS_CODE_MB / Number(NUMBERS.DISK_MB)));
  const features = $derived(pagePath(lang, "features"));

  // the server sends the finished numbers; the count starts from the browser
  let secure = $state<string>(NUMBERS.SECURE_US);
  let mb = $state<string>(NUMBERS.DISK_MB);
  let secureEl: HTMLElement, mbEl: HTMLElement, feedEl: HTMLElement, sayEl: HTMLElement;
  $effect(() => countUp(secureEl, Number(NUMBERS.SECURE_US), 1, (s) => (secure = s)));
  $effect(() => countUp(mbEl, Number(NUMBERS.DISK_MB), 1, (s) => (mb = s)));

  // The team's job, in beats: each row works, then is done; the last waits for
  // the person, is approved, rests, and the next round begins. ROUND past the
  // last row is the finished state, which is also what stands still.
  const ROUND = 9;
  let beat = $state(ROUND - 2);
  $effect(() => {
    if (reducedMotion()) return;
    let on = false;
    const id = setInterval(() => {
      if (on && !motion.still) beat = (beat + 1) % ROUND;
    }, 950);
    const stop = onScreen(feedEl, (v) => {
      if (v && !on) beat = 0;
      on = v;
    });
    return () => {
      clearInterval(id);
      stop();
    };
  });
  const rowState = (i: number) => (beat < i * 2 ? "wait" : beat === i * 2 ? "work" : "done");

  // Spoken words landing in the composer, a word at a time.
  let said = $state<string | null>(null);
  $effect(() => {
    const line = t.voice.say;
    if (reducedMotion() || !("Segmenter" in Intl)) return;
    const words = [...new Intl.Segmenter(lang, { granularity: "word" }).segment(line)].map((s) => s.segment);
    let n = 0,
      on = false;
    const id = setInterval(() => {
      if (!on || motion.still) return;
      n = (n + 1) % (words.length + 12); // the extra beats hold the finished line
      said = words.slice(0, n).join("");
    }, 210);
    const stop = onScreen(sayEl, (v) => (on = v));
    return () => {
      clearInterval(id);
      stop();
      said = null;
    };
  });
</script>

<section id="what">
  <div class="wrap">
    <Reveal as="h2" className="sec-title">{t.h2}</Reveal>
    <div class="bento">
      <article class="bcard s4">
        <h3>{t.code.h}</h3>
        <p class="bp">{t.code.p}</p>
        <div class="push">
          <p class="bnum" bind:this={secureEl}><span aria-hidden="true">{secure}<small>%</small></span><span class="sr">{NUMBERS.SECURE_US}%</span></p>
          <ul class="brows">
            {#each CODING_SECURE.slice(0, 3) as [name, v], i (name)}
              <li class:us={i === 0}><span>{name}</span><i><b style="width: {v}%"></b></i><em>{v.toFixed(1)}%</em></li>
            {/each}
          </ul>
          <Rich className="bfoot" text={t.code.cond} />
        </div>
      </article>

      <article class="bcard s2" id="models">
        <h3>{t.models.h}</h3>
        <p class="bp">{t.models.p}</p>
        <div class="bbelt push" aria-hidden="true">
          {#each LOGOS as row, r (r)}
            <!-- the row twice over: the belt moves by exactly one copy, so it never ends -->
            <div class="belt" class:back={r === 1}>
              {#each [...row, ...row] as l, i (i)}<span><svg><use href="#lg-{l}" /></svg></span>{/each}
            </div>
          {/each}
        </div>
        <button type="button" class="bmore" onclick={openProviders}>{t.models.more}</button>
      </article>

      <article class="bcard">
        <h3>{t.team.h}</h3>
        <p class="bp">{t.team.p}</p>
        <ul class="bfeed push" bind:this={feedEl}>
          {#each t.team.feed as f, i (f.what)}
            <li data-state={rowState(i)}>
              <b>{f.who}</b><span>{f.what}</span>
              {#if "ask" in f}<em aria-hidden="true">{f.ask}</em>{/if}
              <i class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="m5 13 4.5 4.5L19 7.5" /></svg></i>
            </li>
          {/each}
        </ul>
        <a class="bmore" href="{features}#teams">{t.team.more}</a>
      </article>

      <article class="bcard bdocs">
        <h3>{t.docs.h}</h3>
        <p class="bp">{t.docs.p}</p>
        <a class="bmore" href="{features}#documents">{t.docs.more}</a>
        <div class="bpages">
          {#each PAGES as name, i (name)}
            <img src={asset(`${name}.webp`)} alt={t.docs.alts[i]} width="620" height="877" loading="lazy" decoding="async" />
          {/each}
        </div>
      </article>

      <article class="bcard s2">
        <h3>{t.voice.h}</h3>
        <p class="bp">{t.voice.p}</p>
        <div class="bvoice" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"
            ><path d="M4 10v4" /><path d="M8 6v12" /><path d="M12 3v18" /><path d="M16 7v10" /><path d="M20 10v4" /></svg>
        </div>
        <!-- the whole line holds the box open, so nothing jumps as the words land -->
        <p class="bsay" bind:this={sayEl} aria-hidden="true"><span class="hold">{t.voice.say}</span><span class="live">{said ?? t.voice.say}<i></i></span></p>
      </article>

      <article class="bcard s4" id="weight">
        <h3>{t.weight.h.replace("{X}", times)}</h3>
        <p class="bp">{t.weight.p}</p>
        <div class="push">
          <p class="bnum" bind:this={mbEl}><span aria-hidden="true">{mb}<small>MB</small></span><span class="sr">{NUMBERS.DISK_MB} MB</span></p>
          <ul class="brows">
            {#each disk as r (r.name)}
              <li class:us={r.us}><span>{r.name}</span><i><b style="width: {r.w}%"></b></i><em>{r.mb.replace(" MB", "")}</em></li>
            {/each}
          </ul>
        </div>
        <a class="bmore" href={pagePath(lang, "pricing")}>{t.weight.more}</a>
      </article>
    </div>
  </div>
</section>
