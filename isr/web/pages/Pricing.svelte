<script lang="ts">
  import PricingPage from "../../../src/lib/components/pages/PricingPage.svelte";
  import Shell from "../Shell.svelte";

  // X-Svelte-Page: Pricing — src/routes/pricing/+page.svelte
  let { lang, page, slug, t, version, head } = $props();
</script>

<Shell {lang} {page} {slug} {t} {version} {head}>
  <PricingPage {t} {lang} />
</Shell>
