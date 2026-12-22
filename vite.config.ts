import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

// Cloudflare Pages serves the public site at a domain root, and local
// development matches it. The GitHub Pages mirror answers under /Aetox-landing,
// where every URL has to carry that prefix; its job in the workflow sets
// GITHUB_PAGES=1.
const base = (process.env.GITHUB_PAGES === "1" ? "/Aetox-landing" : "") as "" | "/Aetox-landing";

export default defineConfig({
  // The one place the subpath is decided; src/lib/base.ts reads it back.
  define: { __BASE_PATH__: JSON.stringify(base) },
  plugins: [
    sveltekit({
      adapter: adapter({ pages: "build", assets: "build", strict: true }),
      paths: { base },
    }),
  ],
});
