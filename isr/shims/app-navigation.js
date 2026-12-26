// svelte-isr navigates with a real page load: there is no client-side router.
// The landing's components still import these names from "$app/navigation";
// the alias in vite.config.js points them here so the components run unchanged.

/**
 * SvelteKit calls back before it swaps a page in place, which is how the header
 * closes its menus and a dialog closes itself. Here the document is replaced at
 * the end of the click instead — closing on the click keeps the state the same
 * for the moment before that. Returns a function that stops it listening.
 */
export function beforeNavigate(fn) {
  if (typeof window === "undefined") return () => {};
  const listener = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("a[href]")) fn();
  };
  window.addEventListener("click", listener, true);
  return () => window.removeEventListener("click", listener, true);
}

/** No client-side navigation happens, so there is nothing to wait for. */
export function afterNavigate(_fn) {}

/** View transitions between client-side routes do not exist here. */
export function onNavigate(_fn) {}

/** The next page is loaded from the server, as a link would load it. */
export function goto(href) {
  location.assign(href);
}
