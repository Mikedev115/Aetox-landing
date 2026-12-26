<script lang="ts">
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: NotFound — a 404 from the backend, in the site's own shell
  // (src/routes/+error.svelte and src/routes/404/+page.svelte)
  let { lang, t, version, status = 404 } = $props();
</script>

<svelte:head>
  <title>{status} · This page could not be found · Aetox</title>
</svelte:head>

<Shell {lang} page="home" {t} {version} head={null}>
  <section class="phead">
    <div class="wrap">
      <p class="eyebrow">Aetox</p>
      <h1>{status}</h1>
      <p class="sub">This page could not be found.</p>
    </div>
  </section>
</Shell>
