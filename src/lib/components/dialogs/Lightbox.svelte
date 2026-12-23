<script lang="ts">
  import { beforeNavigate } from "$app/navigation";
  import { closeLightbox, lightbox } from "#lib/lightbox.svelte.ts";

  // One native <dialog> for the whole page — it gives Esc, the backdrop and
  // focus return for free, which is why this is not a div with a z-index.
  let { label, close }: { label: string; close: string } = $props();

  let ref: HTMLDialogElement;

  $effect(() => {
    if (lightbox.current && ref && !ref.open) ref.showModal();
  });

  beforeNavigate(() => ref?.close());

  // The picture was opened with a press, so a press on it or beside it closes it.
  const onpress = () => ref.close();
</script>

<dialog id="lightbox" bind:this={ref} aria-label={label} onclick={onpress} onclose={closeLightbox}>
  <button class="lb-close" type="button" aria-label={close}>✕</button>
  {#if lightbox.current}
    <img src={lightbox.current.src} alt={lightbox.current.alt} />
  {/if}
</dialog>
