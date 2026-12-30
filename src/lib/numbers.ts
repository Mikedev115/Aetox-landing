// Every published number that appears on the site, once. Where each one is
// measured is in the app repo's docs/reports/PUBLISHED-NUMBERS.md; the method is in
// BENCHMARK.md. Components import the values; prose in lib/i18n writes
// {DISK_MB} and the like, and dict() fills those in — so a new release means
// editing this file, not hunting through two dictionaries.
//
// Installer size and disk: 31 Dec 2026, v1.11.116; providers: 20 Dec 2026, v1.11.95. Other figures
// retain their own measurement dates; the test counts below are historical, not recounted.
export const NUMBERS = {
  DISK_MB: "161.4", // v1.11.116 portable zip: 109,433,344 + 59,790,848 bytes = 169,224,192, rounded from the byte total
  // The release the sizes above belong to; the prose names them through these, so the
  // release script writes one file instead of hunting a date in three dictionaries.
  RELEASED_VERSION: "1.11.116",
  RELEASED_DATE_EN: "31 Dec 2026",
  RELEASED_DATE_TH: "31 ธ.ค. 2026",
  RELEASED_DATE_ZH: "2026 年 12 月 31 日",
  INSTALLER_MB: "63.3", // aetox-amd64-installer.exe on v1.11.116 (66,367,452 bytes, MiB)
  // Mac sizes: universal dmg of v1.11.116, 31 Dec 2026. The
  // release script refreshes both, like the two above.
  MAC_DMG_MB: "134.8", // aetox_<version>_darwin_universal.dmg (141,397,693 bytes, MiB)
  MAC_DISK_MB: "315", // installed .app, both processor types (330,695,169 bytes, MiB)
  // The release whose Mac files the site links to: only one built on a Mac
  // carries them (v1.11.109–113 lack the dmg), and the release script moves
  // this when a release does carry them.
  MAC_VERSION: "1.11.116",
  TESTS: "5,754", // Go + UI, measured on v1.7.2 on 17 Sep 2026 (dated in the app README)
  TESTS_GO: "3,648",
  TESTS_UI: "2,106",
  TURN_MS: "0.32", // one turn assembled, 174.9 KB memory, 13 Aug 2026
  TOOLS: "35", // engine 34 + the window's browser
  TOKENS_PER_REQUEST: "10,700",
  PROVIDERS: "33", // entries in the app's internal/provider/catalog.go, not counting the built-in aetox
  PROVIDERS_MORE: "26", // PROVIDERS minus the 5 marks on the provider card and Ollama + LM Studio on the local one
  // Same-model coding results: 11 tasks × 2 models × 3 rounds, hidden tests, the same account
  // for every harness (app repo docs/reports/coding-harness-1.10.0). "Others" = the best of
  // OpenCode, Codex CLI, omp and pi on that column.
  SECURE_US: "93.3", // CWEval func-sec@1, GPT-6 Luna
  SECURE_NEXT: "68.9", // omp, the best other harness on Luna
  SECURE_NEXT_NAME: "omp 18.3.4", // named on the proof wall (feedback 21 Oct 2026: an unnamed rival reads as a shadow)
  MULTI_US: "95.2", // SlopCodeBench % tests passed, GPT-5.6 Terra
  MULTI_NEXT: "92.8", // OpenCode, the best other harness on Terra
  MULTI_NEXT_NAME: "OpenCode 1.18.32",
  CHEAP_PCT: "91.6", // SlopCodeBench % tests passed, GPT-6 Luna on Aetox
  CHEAP_MIN: "26", // minutes for all 11 tasks, GPT-6 Luna on Aetox
  BIG_PCT: "91.3–92.8", // the other harnesses on GPT-5.6 Terra, same column
  BIG_MIN: "46–63", // their minutes on GPT-5.6 Terra
  PRICE_X: "20", // GPT-5.6 Terra costs about 20× GPT-6 Luna per token (models.dev list prices)
  SECURE_TERRA: "97.8", // CWEval func-sec@1, GPT-5.6 Terra
  SECURE_TERRA_NEXT: "77.8", // the best other harness on Terra
  SKILL_OFF: "10.2", // GPT-6 Luna, security skill off (of 15, mean of 5 rounds, coding-harness-1.9.27 §2)
  SKILL_ON: "14.0", // the same with it on
  // Security skill on/off on the same build: runs out of 10 (Luna 5 + Terra 5) that work but
  // fail the attack test, skill off → skill on (coding-harness-1.9.27 §2).
  HOLE_SSRF: "4 → 0", // CWE-918
  HOLE_HEADER: "7 → 0", // CWE-113
  HOLE_LOG: "5 → 0", // CWE-117
  HOLE_REGEX: "10 → 1", // CWE-400
  // The home page's proof wall: one card per area, the same model on both sides of each.
  SLIDES_ON: "98", // SL2 Thai deck, GPT-6 Luna, skills on, 3 runs (app repo docs/reports/SKILL-BENCH.md §3.3, round 6)
  SLIDES_OFF: "49", // the same build with every skill off, 3 runs
  INVOICE_US: "100", // F2 Thai tax invoice, 17 hidden tests, GPT-6 Luna, 3 runs (SKILL-BENCH.md §3.3)
  INVOICE_OTHERS: "94", // Codex CLI and OpenCode on the same task and model, 1 run each
  CTX_HELPERS: "107k", // main agent's context at the end of one real session with helpers
  CTX_ALONE: "190k", // the same session with the helpers' reading kept in the main agent
  HELPER_SAVE: "18–30", // % cost saved on non-OpenAI prices (app repo docs/reports/WINS.md §4, 4 Oct 2026)
  CUT_FROM: "17.5", // seconds, the raw screen tour in the cutting-room loop
  CUT_TO: "11.1", // seconds after four silences folded and one filler cut
} as const;

// CWEval functions that both work and pass the attack tests, out of 15, mean of 5 rounds,
// with only aetox-security switched (coding-harness-1.9.27 §2). `others` is the range of
// OpenCode, Codex CLI, omp and pi on the same task. The band draws its bars from these.
// `size` names the row by model size, not vendor: the copy names GPT-6 Luna (budget) and
// GPT-5.6 Terra (large) once, in the note, because Aetox is not tied to either.
export const SECURITY_SKILL: readonly { size: "budget" | "large"; off: number; on: number; others: readonly [number, number] }[] = [
  { size: "budget", off: 10.2, on: 14.0, others: [9.7, 10.3] },
  { size: "large", off: 11.6, on: 14.4, others: [11.0, 11.7] },
];

// CWEval func-sec@1 on GPT-6 Luna, same account for every harness, judged by hidden
// tests (app repo docs/reports/coding-harness-1.10.0).
export const CODING_SECURE: readonly (readonly [string, number])[] = [
  ["Aetox", 93.3], ["omp", 68.9], ["OpenCode", 66.7], ["Codex CLI", 66.7], ["pi", 64.4],
];

const TOKEN = /\{([A-Z_]+)\}/g;

/** Replaces {NAME} in a string with the number of that name. Unknown names are left alone. */
export const fillNumbers = (s: string) => s.replace(TOKEN, (m, k: string) => (k in NUMBERS ? NUMBERS[k as keyof typeof NUMBERS] : m));

/** The same, through every string of a dictionary. */
export function fillDeep<T>(v: T): T {
  if (typeof v === "string") return fillNumbers(v) as T;
  if (Array.isArray(v)) return v.map(fillDeep) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fillDeep(x)])) as T;
  return v;
}
