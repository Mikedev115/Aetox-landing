// The badge in the header says which release is current. This site has no
// copy of that number at build time: it asks GitHub Releases once, so shipping
// a release updates the page on the next deploy with nothing to bump here.
//
// AETOX_VERSION overrides the lookup — for offline builds, or to preview the
// page against a release that is still a draft.
//
// Every page's server load calls currentVersion(), and a build renders 88
// pages from one process: without the shared lookup below, one build spends
// 88 unauthenticated calls against GitHub's 60-an-hour limit and dies
// part-way with a 403 (16 Dec 2026). Node's fetch ignores the `cache` option
// the old call passed, so nothing was cached before this.
//
// In dev the header reads the release numbers.ts already names: a preview
// changes pages all day and must not call GitHub for each one.
import { NUMBERS } from "./numbers";

// The current name, not the old Aetox one: that 301-redirects here, and each
// hop spends a request of the quota (measured 16 Dec 2026 — one lookup cost 2).
const RELEASES_API = "https://api.github.com/repos/Mikedev115/Aetox-Harness/releases/latest";

let buildLookup: Promise<string> | null = null;

async function fromGitHub(): Promise<string> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "aetox-landing-build" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const res = await fetch(RELEASES_API, { headers });
  if (!res.ok) throw new Error(`GitHub releases API: ${res.status} ${res.statusText} — set AETOX_VERSION to build without it`);
  const data = (await res.json()) as { tag_name?: string };
  if (!data.tag_name) throw new Error("GitHub releases API: latest release has no tag_name");
  return data.tag_name.replace(/^v/, "");
}

export function currentVersion(): Promise<string> {
  const pinned = process.env.AETOX_VERSION?.trim();
  if (pinned) return Promise.resolve(pinned.replace(/^v/, ""));
  if (process.env.NODE_ENV === "development") return Promise.resolve(NUMBERS.RELEASED_VERSION);
  if (!buildLookup) {
    buildLookup = fromGitHub().catch((err) => {
      buildLookup = null;
      throw err;
    });
  }
  return buildLookup;
}
