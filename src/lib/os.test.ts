// node --test src/lib/os.test.ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { detectOs, forOs } from "./os.ts";

test("reads the desktop system; phones keep the default", () => {
  const cases: [string, string, number, string][] = [
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Win32", 0, "windows"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", 0, "macos"],
    ["Mozilla/5.0 (X11; Linux x86_64)", "Linux x86_64", 0, "linux"],
    ["Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:140.0)", "", 0, "linux"],
    ["Mozilla/5.0 (Linux; Android 14; Pixel 8)", "Linux armv8l", 5, "windows"],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", "iPhone", 5, "windows"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", 5, "windows"], // iPad
    ["Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)", "Linux x86_64", 0, "windows"],
    ["", "", 0, "windows"],
  ];
  for (const [ua, platform, touch, want] of cases) assert.equal(detectOs(ua, platform, touch), want, ua || "(empty)");
});

test("rewrites data folder, home folder and Ctrl", () => {
  const p = "`%APPDATA%\\Aetox\\tools\\x`";
  assert.equal(forOs(p, "windows"), p);
  assert.equal(forOs(p, "macos"), "`~/Library/Application Support/aetox/tools/x`");
  assert.equal(forOs(p, "linux"), "`~/.config/aetox/tools/x`");
  assert.equal(forOs("%APPDATA%\\Aetox", "linux"), "~/.config/aetox");
  assert.equal(forOs("`%AppData%\\aetox`", "linux"), "`~/.config/aetox`");
  assert.equal(forOs("`%APPDATA%\\Aetox\\memory\\` and `x`", "linux"), "`~/.config/aetox/memory/` and `x`");
  assert.equal(forOs("`%APPDATA%\\Aetox\\prompts\\<name>.md` — the file", "linux"), "`~/.config/aetox/prompts/<name>.md` — the file");
  assert.equal(forOs("`%USERPROFILE%\\.aetox\\skills\\<ชื่อ>\\SKILL.md`", "macos"), "`~/.aetox/skills/<ชื่อ>/SKILL.md`");
  assert.equal(forOs("Ctrl+Shift+V", "macos"), "⌘+Shift+V");
  assert.equal(forOs("Ctrl K", "linux"), "Ctrl K");
});

test("leaves a text that lists the systems side by side", () => {
  const all = "`%APPDATA%\\Aetox` · `~/Library/Application Support/aetox` · `~/.config/aetox`";
  assert.equal(forOs(all, "macos"), all);
  assert.equal(forOs("Ctrl (⌘ on a Mac)", "macos"), "Ctrl (⌘ on a Mac)");
});
