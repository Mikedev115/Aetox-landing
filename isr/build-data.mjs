// Builds isr/backend/data.json from the site's own modules — the same values the
// SvelteKit server load handed the components at build time: every route's
// <head>, the dictionary per language, the privacy policy, each docs page, and
// the version badge. Run with AETOX_VERSION pinned to build offline.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

const vite = await createServer({
  configFile: false,
  root,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true, include: [] },
  define: { __BASE_PATH__: JSON.stringify("") },
});

try {
  const { PAGES, pagePath, docsPath, docsUrl } = await vite.ssrLoadModule("/src/lib/site.ts");
  const { LANGS, dict, policy } = await vite.ssrLoadModule("/src/lib/i18n/index.ts");
  const { buildHead } = await vite.ssrLoadModule("/src/lib/head.ts");
  const { docSlugs, docs, findDoc, llmsText } = await vite.ssrLoadModule("/src/lib/docs/index.ts");
  const { currentVersion } = await vite.ssrLoadModule("/src/lib/version.ts");

  const version = await currentVersion();
  const routes = {};
  const heads = {};
  const languages = {};

  for (const lang of LANGS) {
    const d = docs(lang);
    const pages = {};
    for (const slug of docSlugs(d)) pages[slug] = findDoc(d, slug);
    languages[lang] = { t: await dict(lang), policy: await policy(lang), docs: pages };

    for (const page of PAGES) {
      if (page === "docs") {
        routes[pagePath(lang, "docs")] = { page: "docs", lang };
        heads[`${lang}|docs|`] = await buildHead(lang, "docs");
        for (const slug of docSlugs(d)) {
          routes[docsPath(lang, slug)] = { page: "docs", lang, slug };
          heads[`${lang}|docs|${slug}`] = await buildHead(lang, "docs", slug);
        }
      } else {
        routes[pagePath(lang, page)] = { page, lang };
        heads[`${lang}|${page}|`] = await buildHead(lang, page);
      }
    }
  }

  const TITLE = "Aetox docs";
  const SUMMARY =
    "Aetox is a Windows desktop harness: it gives a model real hands — files, a terminal, a browser, a language server — for documents and for code. These pages cover install, first run, connecting a model, the two desks, teams, memory and skills, and updating.";
  const en = docs("en");
  const llms = llmsText(TITLE, SUMMARY, en.groups, en.pages, docsUrl("en"));

  fs.mkdirSync(path.join(here, "backend"), { recursive: true });
  const json = JSON.stringify({ version, routes, heads, languages });
  fs.writeFileSync(path.join(here, "backend", "data.json"), json);
  fs.writeFileSync(path.join(here, "backend", "llms.txt"), llms);
  console.log(`version ${version}; ${Object.keys(routes).length} routes; data.json ${(json.length / 1024).toFixed(0)} KB; llms.txt ${llms.length} bytes`);
} finally {
  await vite.close();
}
