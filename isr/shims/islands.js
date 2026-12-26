import path from "node:path";

// The components in src/lib are shared with the SvelteKit site, which does not
// know `?island`, so they import each other the ordinary way. This adds the mark
// to the ones that people can press. In a page with `export const islands = true`
// only they get a script; in every other page the mark changes nothing.
const LIVE = new Set(["Header", "DocsSearch", "CopyPage", "ProviderDialog", "Lightbox"]);

export const islands = {
  name: "aetox:islands",
  enforce: "pre",
  async resolveId(source, importer) {
    if (!importer || importer.startsWith("\0") || path.isAbsolute(source)) return null;
    if (!source.endsWith(".svelte") || !LIVE.has(path.basename(source, ".svelte"))) return null;
    const file = await this.resolve(source, importer, { skipSelf: true });
    return file && this.resolve(`${file.id}?island`, importer, { skipSelf: true });
  },
};
