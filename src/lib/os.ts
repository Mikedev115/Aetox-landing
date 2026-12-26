// Which desktop system a visitor is on, and how text written the Windows way
// reads on the other two. Pure, so `node --test src/lib/os.test.ts` covers it.
export type Os = "windows" | "macos" | "linux";

export function detectOs(ua: string, platform: string, touchPoints = 0): Os {
  const s = `${platform} ${ua}`;
  // A phone cannot run the desktop app: it keeps the default. An iPad says it
  // is a Mac, and Android says it is Linux.
  if (/Android|iPhone|iPad|iPod|CrOS/i.test(s)) return "windows";
  if (/Mac/i.test(s)) return touchPoints > 1 ? "windows" : "macos";
  return /Linux|X11/i.test(s) ? "linux" : "windows";
}

const DATA: Record<Exclude<Os, "windows">, string> = {
  macos: "~/Library/Application Support/aetox",
  linux: "~/.config/aetox",
};

// The rest of a Windows path: \segment\segment, ending at a space or a quote.
const REST = String.raw`((?:\\[^\\\s\x60"'·|]*)*)`;
const APP_DATA = new RegExp(String.raw`%APPDATA%\\Aetox` + REST, "gi");
const HOME = new RegExp("%USERPROFILE%" + REST, "gi");
const slashes = (s: string) => s.replace(/\\/g, "/");

/**
 * `%APPDATA%\Aetox\…`, `%USERPROFILE%\…` and Ctrl as this system writes them.
 * A text that already names another system's form is listing them side by side
 * and is left as written.
 */
export function forOs(text: string, os: Os): string {
  if (os === "windows" || /Application Support|~\/\.config\/aetox|⌘/.test(text)) return text;
  const out = text
    .replace(APP_DATA, (_m, rest: string) => DATA[os] + slashes(rest))
    .replace(HOME, (_m, rest: string) => "~" + slashes(rest));
  return os === "macos" ? out.replace(/\bCtrl\b/g, "⌘") : out;
}
