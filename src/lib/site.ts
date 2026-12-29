// Every outward link on the page, in one place. The Store id and the winget
// line are the two that change if the listing is ever re-published.
import type { Lang } from "#lib/i18n/index.ts";

import { BASE_PATH } from "#lib/base.ts";
import { NUMBERS } from "#lib/numbers.ts";

export const BASE = BASE_PATH;

const PUBLIC_URL = "https://aetox-landing.pages.dev/";

// Set VITE_SITE_URL when the site answers on a domain of its own. Vite inlines
// it into the prerendered HTML and the client bundle alike, so canonical and
// og:url cannot disagree between the two. The GitHub Pages mirror builds the
// same canonical URL, pointing here.
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? PUBLIC_URL;

// The app repo's own Pages. A copy of the privacy policy has to stay there:
// that URL is registered with the Microsoft Store listing. This site carries
// the same policy at /privacy/ and /th/privacy/ — see privacyPath(). Since the
// repo became Aetox-Harness, Pages serves it there; the old /Aetox/ path is a 404
// (checked 18 Oct 2026), so the Store listing has to point at this one too.
export const AETOX_PAGES = "https://mikedev115.github.io/Aetox-Harness/";
export const STORE_PRIVACY_URL = `${AETOX_PAGES}privacy.html`;
// The site's pages. Every one exists in both languages: English at the root,
// Thai under /th/. The header, the footer and the language switch all draw
// from this list, so adding a page here is what makes it reachable.
export const PAGES = ["home", "features", "pricing", "safety", "work", "docs", "faq", "supporters", "download", "privacy"] as const;
export type PageKey = (typeof PAGES)[number];
const SLUG: Record<PageKey, string> = {
  home: "", features: "features/", pricing: "pricing/", safety: "safety/", work: "work/", docs: "docs/", faq: "faq/", supporters: "supporters/", download: "download/", privacy: "privacy/",
};
/** Site-relative href of a page, e.g. /th/pricing/ */
export const pagePath = (lang: Lang, page: PageKey = "home") => `${BASE}${lang === "en" ? "/" : `/${lang}/`}${SLUG[page]}`;
/** Absolute URL of a page, for canonical/alternate/og tags. */
export const pageUrl = (lang: Lang, page: PageKey = "home") => new URL(`${lang === "en" ? "" : `${lang}/`}${SLUG[page]}`, SITE_URL).toString();
export const privacyPath = (lang: Lang) => pagePath(lang, "privacy");
/** One page of the docs section: /docs/first-run/ · no slug is the index. */
export const docsPath = (lang: Lang, slug?: string) => `${pagePath(lang, "docs")}${slug ? `${slug}/` : ""}`;
/** Absolute URL of a docs page, for its canonical tag. */
export const docsUrl = (lang: Lang, slug?: string) => (slug ? new URL(`${slug}/`, pageUrl(lang, "docs")).toString() : pageUrl(lang, "docs"));
export const homePath = (lang: Lang) => pagePath(lang, "home");
export const CASE_STUDIES_URL = `https://mikedev115.github.io/Aetox-Harness/case-studies/web-pages/restaurant.html`;

export const STORE_URL = "https://apps.microsoft.com/detail/9N4KKBRRSCZZ";
export const WINGET_CMD = "winget install --id=9N4KKBRRSCZZ --source=msstore";
export const GITHUB = "https://github.com/Mikedev115/Aetox";
export const RELEASES = `${GITHUB}/releases/latest`;
// The app's own installer straight off the latest release, so the button
// downloads the file instead of opening the release page. Not code-signed:
// SmartScreen asks once (the Store package is the signed one).
export const APP_SETUP_URL = `${GITHUB}/releases/latest/download/aetox-amd64-installer.exe`;
// One number for the phone app: the two links below and the "Android · app …"
// label in every language all read it, so a bump is one edit. It must equal
// mobile/android/app/build.gradle in the app repo — mobile/tests/version.test.ts
// checks that when the two checkouts sit side by side.
export const MOBILE_VERSION = "0.3.65";
export const MOBILE_RELEASE = `https://github.com/Mikedev115/Aetox-Harness/releases/tag/mobile-v${MOBILE_VERSION}`;
export const MOBILE_APK = `https://github.com/Mikedev115/Aetox-Harness/releases/download/mobile-v${MOBILE_VERSION}/Aetox-Mobile-Android-Test.apk`;
// The console's own installer (app repo DECISIONS §333): a separate download
// from the app, never in the Store. Named off the app updater's suffixes.
// The Mac console: aetox + aetox-engine in one folder, both processor types.
// Like the .dmg it comes from the release that has Mac files, not the latest.
export const CLI_MAC_URL = `${GITHUB}/releases/download/v${NUMBERS.MAC_VERSION}/aetox-cli-darwin-universal.tar.gz`;
export const CLI_SETUP_URL = `${GITHUB}/releases/latest/download/aetox-cli-setup.exe`;
// Linux ships out of the same release since v1.11.40: a Debian package whose
// file name carries the version, and a portable tarball whose name never
// changes. The tarball is linked straight; the .deb is picked from the release
// page, because a URL built from the version 404s on every build made before
// that release was published.
export const LINUX_TARBALL_URL = `${GITHUB}/releases/latest/download/aetox-linux-amd64-portable.tar.gz`;
// The Mac download: one universal .dmg for Apple silicon and Intel. Its name
// carries the version, so the link names the release that has the file
// (MAC_VERSION in numbers.ts), never the latest one, which may have none.
export const macDmgUrl = (version: string = NUMBERS.MAC_VERSION) =>
  `${GITHUB}/releases/download/v${version}/aetox_${version}_darwin_universal.dmg`;
export const ISSUES = `${GITHUB}/issues`;
// The measurement shelf moved under docs/reports/ on 2026-09-20; ARCHITECTURE.md
// is a private record since 2026-09-19 and has no public address any more.
export const BENCHMARK_MD = `${GITHUB}/blob/main/docs/reports/BENCHMARK.md`;
// Every report and the latest edition of each subject: the proof wall's method link.
export const REPORTS = `${GITHUB}/blob/main/docs/reports/README.md`;
export const CODING_BENCH = `${GITHUB}/blob/main/docs/reports/coding-harness-1.10.0/README.md`;
// The score tables the proof wall's "next harness" names point at, one per model and language.
export const CODING_LUNA = `${GITHUB}/blob/main/docs/reports/coding-harness-1.10.0/README.en.md#gpt-6-luna--reasoning-medium`;
export const CODING_TERRA = `${GITHUB}/blob/main/docs/reports/coding-harness-1.10.0/README.en.md#gpt-56-terra--reasoning-medium`;
export const CODING_LUNA_TH = `${CODING_BENCH}#gpt-6-luna--ความคิด-medium`;
export const CODING_TERRA_TH = `${CODING_BENCH}#gpt-56-terra--ความคิด-medium`;
// The security-skill on/off test (section 2 of that release's report).
export const SECURITY_BENCH = `${GITHUB}/blob/main/docs/reports/coding-harness-1.9.27/README.md#2-ชนะ-cweval-เพราะอะไร`;
// The two models every same-model number was measured on, on OpenAI's own pages.
export const MODEL_LUNA = "https://developers.openai.com/api/docs/models/gpt-6-luna";
export const MODEL_TERRA = "https://developers.openai.com/api/docs/models/gpt-5.6-terra";
// The Thai tax invoice card's tests, written by the Aetox team.
export const INVOICE_TESTS = `${GITHUB}/tree/main/docs/reports/coding-harness-2026-09-27/tasks/F2-thai-invoice/hidden-tests`;
export const LICENSE = `${GITHUB}/blob/main/LICENSE`;
export const THIRD_PARTY = `${GITHUB}/blob/main/THIRD-PARTY-NOTICES.md`;
export const CONTACT_MAIL = "mailto:phrmsawanachyphl@gmail.com";
export const DEMO_VIDEO = "https://www.youtube.com/watch?v=FcbsND9iRhk";

/** A file served from this site's public/ folder. */
export const asset = (name: string) => `${BASE}/assets/${name}`;

// The screen recordings and card pictures were shot in English and Thai only
// (README, "Images and video"). Chinese pages borrow the English set until a
// zh shoot exists, rather than asking for files that are not there.
export const assetLang = (lang: Lang): "en" | "th" => (lang === "th" ? "th" : "en");

/** A picture of the app, shot in both of its themes: `<name>-<lang>-<dark|light>.webp`. */
export const appShot = (name: string, lang: Lang, ext: "webp" | "mp4" = "webp") => {
  const file = (theme: string) => asset(`${name}-${assetLang(lang)}-${theme}.${ext}`);
  return { src: file("dark"), light: file("light") };
};

/** The share card for a page, one per language (the home hero and its proof). */
// Chinese has no card of its own yet, so it shares the English one.
export const ogImage = (lang: Lang) => new URL(lang === "th" ? "assets/og-th.png" : "assets/og.png", SITE_URL).toString();
