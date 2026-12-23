// The theme the page is showing, for the parts CSS cannot switch: a <video> has
// one address, so the loops ask here which take to play. Pictures do not need
// it — both are in the markup and CSS shows one (.on-dark / .on-light).
export type Theme = "dark" | "light";
export const theme = $state<{ name: Theme }>({ name: "dark" });

/** Follow <html data-theme>, which app.html sets before paint and ThemeToggle flips. */
export function followTheme() {
  const read = () => (theme.name = document.documentElement.dataset.theme === "light" ? "light" : "dark");
  read();
  const mo = new MutationObserver(read);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
