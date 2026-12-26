import path from "node:path";
import { fileURLToPath } from "node:url";
import { svelteIsr } from "svelte-isr/vite";
import { islands } from "./shims/islands.js";

const here = path.dirname(fileURLToPath(import.meta.url));

// The landing rendered by svelte-isr: the same Svelte components under src/lib,
// fed by isr/backend (JSON + X-Svelte-Page). Every page is the same for every
// visitor, so all of them are kept in the ISR cache until on-demand invalidation.
export default svelteIsr({
  backend: "http://127.0.0.1:8080",
  cache: ["/", "/{*rest}"],
  template: "web/app.html",
  vite: {
    publicDir: path.resolve(here, "../static"),
    // src/lib/base.ts reads the subpath the SvelteKit config used to define;
    // svelte-isr serves at the root ("").
    define: { __BASE_PATH__: JSON.stringify("") },
    plugins: [islands],
    resolve: {
      alias: {
        // The landing's components import SvelteKit's navigation API; under
        // svelte-isr a link is a full page load, so the shim stands in for it.
        "$app/navigation": path.resolve(here, "shims/app-navigation.js"),
        "$app/state": path.resolve(here, "shims/app-state.js"),
      },
    },
    server: { fs: { allow: [path.resolve(here, "..")] } },
  },
});
