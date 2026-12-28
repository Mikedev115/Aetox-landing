// English copy — the base language. Thai in ./th.ts must carry the same keys;
// TypeScript enforces that through the Dict type in ./index.ts.
//
// Strings may use a little inline markup rendered by <Rich>: **bold**, `code`,
// [text](url). Every number here comes from a real run — the sizes and
// counts are {NAME} placeholders filled from lib/numbers.ts, so they are
// written once; docs/PUBLISHED-NUMBERS.md says where each one is measured.

export const en = {
  meta: {
    title: "Aetox · Hand it over. We'll run it.",
    description:
      "Say what you want and Aetox runs the work: a company of agents on your computer for everyday jobs, and a coding system that gets more out of the model you already use. Free, for Windows, macOS and Linux.",
    ogDescription: "Build a company on your computer. An ordinary model can do more than you think.",
    ogAlt: "Aetox: Hand it over. We'll run it. Build a company on your computer. An ordinary model can do more than you think: secure code 93.3% vs 68.9% on the same model",
  },
  // The download button, named for the visitor's system (ui/GetButton).
  get: { windows: "Download for Windows", macos: "Download for macOS", linux: "Download for Linux" },
  nav: {
    overview: "Overview",
    uses: "What it does",
    allUses: "All capabilities",
    pricing: "Pricing in practice",
    safety: "Safety",
    work: "Real work",
    faq: "FAQ",
    docs: "Docs",
    supporters: "Support the project",
    download: "Download",
    privacy: "Privacy",
    menu: "Menu",
    theme: "Toggle light/dark theme",
    lang: "ไทย",
    langTitle: "อ่านภาษาไทย",
    announceBefore: "Aetox ",
    announceAfter: " is out. See what changed",
    backToTop: "Aetox, back to top",
  },
  hero: {
    h1: "Hand it over. We'll run it.",
    lede: "Say what you want. Aetox lines up the team and the tools, and hands back finished work.",
    other: "All ways to install",
    size: "{INSTALLER_MB} MB installer",
    sizeMac: "{MAC_DMG_MB} MB dmg",
    osWin: "Windows 10+",
    osMac: "macOS 12+",
    osLinux: "Linux",
    osWinAria: "Aetox for Windows: download",
    osMacAria: "Aetox for macOS: download",
    osLinuxAria: "Aetox for Linux: download",
  },
  // The home page's own copy: the stage's tabs (each a take from the app), then
  // one card per claim. Prose elsewhere tells each of these in full.
  home: {
    stage: {
      label: "The app, one job per tab",
      note: "Scripted walkthroughs of the real app, not benchmark runs.",
      pause: "Pause all motion",
      play: "Play motion",
      tabs: [
        { k: "Build a site", alt: "Aetox building a one-page coffee shop site: the request, a finished four-step plan in the chat, and the full plan open on the right" },
        { k: "Fix code", alt: "Aetox in a code project: a coupon bug fixed, the two changed files listed with their line counts, and the project's 42 tests passing in the terminal" },
        { k: "Hand it to a team", alt: "Aetox handing three launch posts to the content team, with the team room open: the assistant and the team's head each on camera, working" },
        { k: "Cut a video", alt: "Aetox's cutting room beside the chat: a promo clip on a timeline with its title, voice, subtitles and music tracks" },
      ],
    },
    h2: "Your model, doing more",
    code: {
      h: "Safer code from the same model",
      p: "It opens the real project and runs the project's own tests before saying done.",
      cond: "CWEval, hidden tests, 3 rounds, GPT-6 Luna on every harness. [The report and where Aetox loses](REPORTS)",
    },
    models: { h: "{PROVIDERS} providers", p: "Sign in, paste a key, or run one on your own machine for free.", more: "See all of them" },
    team: {
      h: "Hand the whole job to a team",
      p: "Each agent does its part and passes it on. You approve what goes out.",
      feed: [
        { who: "content", what: "Cocoa launch post drafted" },
        { who: "editor", what: "Reviewed, sent back 2 word fixes" },
        { who: "you", what: "The post, before the shop page", ask: "Approve" },
      ],
      more: "How teams work",
    },
    docs: {
      h: "Work comes back as real files",
      p: "Pages set to Thai, English and Chinese standards, and workbooks that keep their formulas.",
      alts: ["A quotation in Thai", "A report in English", "An official letter in Chinese"],
      more: "Documents and spreadsheets",
    },
    voice: { h: "Say it instead", p: "Your words appear in the composer as you speak, or talk it through on a call.", say: "Sum up this morning's meeting, then draft the email to the team" },
    weight: { h: "{X}× smaller than VS Code", p: "Disk used after install on Windows, v{RELEASED_VERSION}, both files.", more: "The full comparison" },
  },
  // The proof wall on /features/: one card per area, every card the same shape.
  // `n` is Aetox, `vs` what it was compared with, `cond` the model and the test.
  wall: {
    cards: [
      { k: "Code · security", n: "{SECURE_US}%", vs: "vs {SECURE_NEXT}%, the next harness: [{SECURE_NEXT_NAME}](CODING_LUNA)", cond: "Secure code on CWEval · GPT-6 Luna · 3 rounds, hidden tests" },
      { k: "Code · long runs", n: "{MULTI_US}%", vs: "vs {MULTI_NEXT}%, the next harness: [{MULTI_NEXT_NAME}](CODING_TERRA)", cond: "Tests passed on SlopCodeBench · GPT-5.6 Terra · 3 rounds" },
      { k: "Slides", n: "{SLIDES_ON}", vs: "vs {SLIDES_OFF}, the same app with skills off", cond: "Thai deck, automatic checks · GPT-6 Luna · 3 runs" },
      { k: "Thai tax invoice", n: "{INVOICE_US}", vs: "vs {INVOICE_OTHERS}, two other harnesses", cond: "VAT, withholding, Buddhist-era dates · [17 hidden tests, written by us](INVOICE_TESTS) · GPT-6 Luna" },
      { k: "Teams", n: "{CTX_HELPERS}", vs: "vs {CTX_ALONE}, the same job without helpers", cond: "Main agent's context only, in one real session, not a controlled test · cost down {HELPER_SAVE}% on non-OpenAI prices" },
      { k: "Video", n: "{CUT_TO} s", vs: "from {CUT_FROM} s, the raw take", cond: "Four silences folded, one filler cut · a real file you keep editing" },
    ],
    note: "Same model on both sides of every card: [GPT-6 Luna](MODEL_LUNA) and [GPT-5.6 Terra](MODEL_TERRA). The highest number measured, CWEval func-sec@1 93.3%, comes from the security skill it ships with. [Method and every round](REPORTS)",
  },
  why: {
    h2: "The model thinks. The harness does the rest.",
    items: [
      { b: "Hands.", s: "Real files, a real browser, a real terminal. The model writes; Aetox hands back the .xlsx, the deck, the commit." },
      { b: "A context architecture of its own.", s: "Nothing is sent because it exists. What the system knows is mapped into a structure — grouped into categories and linked to each other — and a run sends only the points a job touches, so the prompt is assembled per job. Skills and MCP servers are a shelf of names the model pays for only when it opens one: fifty skills cost what five cost, and every agent takes its own." },
      { b: "Knowledge the model doesn't have.", s: "Skills carry what a model can't guess: the 1280×720 frame of a slide room, how an attacker breaks a path check, how a Thai tax invoice rounds." },
      { b: "Skills built into the system, not bolted on.", s: "Each skill is written against Aetox's own tools, checks and file builders, so the model reads it and acts on it with hands that fit. Every new or tuned skill is measured on the same model with it on and off; skills that did not help were taken out." },
      { b: "A check before it hands work back.", s: "It runs the tests, opens the file it made, and says what it could not prove." },
    ],
    foot: "The same harness drives all {PROVIDERS} providers, so the gain moves with you when you change models.",
  },
  models: {
    h2: "Bring the model you already pay for",
    p: "Three ways in; use the one you already have. Switch models mid-chat and the whole context comes with you.",
    ways: [
      { k: "Sign in", h: "You have an account", s: "Sign in, no key to copy." },
      { k: "Paste a key", h: "A provider you pay", s: "An API key from any of them, or an OpenAI-compatible endpoint of your own." },
      { k: "On your machine", h: "Pay nothing", s: "What you type never leaves the machine, and it keeps working offline." },
    ],
    free: "Free",
    pics: { comfy: "ComfyUI · pictures", sd: "Stable Diffusion WebUI · pictures" },
    picsNote: "Draw on your own GPU through ComfyUI or Stable Diffusion WebUI (Forge Neo, Forge or A1111), FLUX.2 klein included",
    more: "See all {PROVIDERS}",
  },
  areas: {
    h2: "Look inside, one area at a time",
    rows: [
      { k: "Developer", s: "It works through your project: reads it, edits files, runs the project's own tests. Real language server, Git, and terminal." },
      { k: "Assistant", s: "Meetings, receipts, research and data become files that open: summaries, Excel, Word, PowerPoint." },
      { k: "Teams", s: "Hand a whole job to a ready-made team. You see who did what, what each handed over and what it cost." },
      { k: "Studio", s: "A long video becomes short clips with subtitles you keep editing." },
      { k: "Phone", s: "Your computer's Aetox on Android or iPhone. Keys never leave the computer." },
      { k: "CLI", s: "Code desk in your terminal, sharing keys, chat and memory with the app." },
    ],
  },
  close: {
    h2: "Your machine, your keys, your call",
    p: "Chats and files stay on your disk, with no server of ours in between. Keys stay on your computer too. You choose how much it may do without asking.",
    safety: "Safety in detail",
    ways: "Microsoft Store · Installer · CLI",
  },
  security: {
    eyebrow: "aetox-security",
    h2: "Our security skill: the same model writes code that holds up to attacks",
    sub: "Tested with the same GPT models on every harness: {SECURE_US}% vs {SECURE_NEXT}%, and {SECURE_TERRA}% vs {SECURE_TERRA_NEXT}%.",
    chart: "Switch on this one skill and the same model writes {SKILL_ON} of 15 functions that both work and hold up, instead of {SKILL_OFF}.",
    models: { budget: "Budget GPT model", large: "Large GPT model" },
    off: "Skill off",
    on: "Skill on",
    others: "Other harnesses",
    holesTitle: "Holes that closed · runs that leaked, out of 10",
    holes: [
      { b: "SSRF: the server fetches a URL an attacker chose", n: "{HOLE_SSRF}" },
      { b: "New lines injected into an HTTP header", n: "{HOLE_HEADER}" },
      { b: "New lines injected into a log", n: "{HOLE_LOG}" },
      { b: "A user's regex that eats the machine", n: "{HOLE_REGEX}" },
    ],
    note: "The code works just as well with the skill on; it adds the defences without costing function. With the skill off, Aetox lands with the other harnesses: the lead is this skill, on from install. Measured with GPT-6 Luna (budget) and GPT-5.6 Terra (large), CWEval, 5 rounds per setting. [Read the test](SECURITY_BENCH)",
  },
  own: {
    title: "Build an environment of your own",
    items: [
      { k: "Add your own tools", s: "have the agent build a new one to your need" },
      { k: "Teach it a skill", s: "a folder with a SKILL.md, ticked onto the desks that need it" },
      { k: "Keep your prompts", s: "a .md in prompts/ becomes a /name, arguments included" },
      { k: "Hire a worker", s: "it brings its own skills, MCP servers and opening line" },
      { k: "Ship it as one pack", s: "skills, prompts, agents, teams, hooks, MCP servers and rooms in one install" },
      { k: "Make the system look like yours", s: "set the background to your own style" },
    ],
    powered: "Powered by Aetox Harness",
    poweredSub: "Progressive disclosure — the principle the Agent Skills standard is built on — applied across skills, tools and memory: a name and a line stay in the prompt, and the body loads when a job opens it.",
    points: [
      "A specialised tool is kept as an index; the real detail loads only when it is called",
      "A tool's token cost drops by up to 10×",
      "Tools can be added freely, without swelling the context",
      "Skills and specialised commands: 64 skills and 39 /commands ship with it, and the system names them — a line each in the prompt, the body only when a job opens it",
      "152 MCP servers wait on a shelf, half of them labelled with what they cost in tokens before you install one; a server adds names, not a whole set of schemas",
      "Memory is split by category and by detail, so the agent reaches what it needs without loading all of it at once",
    ],
    result: {
      lead: "The result:",
      body: "the agent reaches every tool and every piece of knowledge it needs, using only the context that requires it — saving tokens, and carrying nothing it is not using.",
    },
  },
  network: {
    lines: [
      "Every model, every editor, every runtime you already use,",
      "one harness that gets more out of every one of them.",
    ],
  },
  modes: {
    items: [
      {
        title: "Assistant",
        lead: "An assistant that finishes the work, not just answers.",
        body: "Point it at a folder of receipts, a two-hour meeting recording, or a question that needs twenty websites. It reads on its own, keeps your tasks and meeting notes, reads your calendar, and the result lands in your folder as a real file, not text in a chat box. For a bigger job it hands the whole thing to a team, a department or the whole company you appointed, from the same chat.",
        addr: "Aetox · assistant",
        alt: "Assistant door: asked which items sold best, it reads the sales files tool by tool, answers with a top-three table, and the Excel summary it wrote opens beside the chat",
      },
      {
        title: "Developer",
        lead: "It writes, runs the tests, and passes before it says done.",
        body: "A file tree, a code editor and a real terminal, as many tabs as you like. It works inside the project you opened, reads AETOX.md or CLAUDE.md, runs the project's own tests before it says done, remembers per project, and writes down plainly what it could not verify.",
        proof: {
          label: "Secure code, same model · CWEval func-sec@1, budget GPT model",
          note: "11 tasks × 2 models × 3 rounds, judged by hidden tests. The lead comes from the security skill it ships with; with that skill off, Aetox lands with the rest. [Read the report](CODING_BENCH)",
        },
        addr: "Aetox · developer",
        alt: "Developer desk: asked to fix a wrong total with stacked coupons, it reads the code, edits two files with diffs, and runs npm test in the terminal beside it: all 42 pass",
      },
    ],
  },
  company: {
    kick: "Team · department · company",
    h2: "Your AI company, at work for you",
    p: "Tell one assistant. It hands the whole job to a team, a department or the company you appointed, and the team room shows you every one of them at work.",
    alt: "The Aetox team room beside the chat: the assistant as CEO on one camera, the content team's head at work on another, with the files it has written so far",
    chain: ["You", "Assistant", "Company", "Department", "Team", "Agent"],
    pillars: [
      { title: "Everyone on camera", body: "The team room gives the assistant and each agent a camera of their own: what it is doing now, the files it has touched, and a live view you can open, or stop." },
      { title: "Every head thinks for itself", body: "Your words reach the head of every rung exactly as you wrote them. Heads split the work, review their people and send it back for fixes. A department hands work to several teams at once." },
      { title: "The result is real files", body: "Work lands in the team's folder and shows up as cards in the assistant's answer. Anything that would be posted or sent outside, the assistant asks you about first." },
    ],
  },
  video: {
    kick: "Make and cut video",
    h2: "Ask for it in one sentence, then cut it yourself",
    lead: "Ask for a clip in one sentence. It designs it, renders it and opens it beside the chat. Tell it what to change, or open the same `.cut` file and edit by hand on a multi-track timeline: the agent and you work on one file.",
    body: "Cut by words, shrink silences, fix misheard words, and add text, subtitles and keyframes while the whole timeline plays live. Undo still works after a restart, and long jobs like transcribing and rendering run in the background with progress.",
    chips: ["Promo films", "Talking-head video, cut by words", "Subtitles from the voice"],
    proof: "In this loop: a 17.5-second screen tour heard on this machine, four silences folded and one filler cut, down to 11.1 seconds. Then the person fixes the line the speech engine misheard and plays it.",
    addr: "Aetox · Cutting room · promo.cut",
    alt: "The Aetox cutting room beside the chat: a promo cut from a screen tour on a multi-track timeline with a title, the talking clip, subtitles, words and a music bed. The person double-clicks the first subtitle, fixes the misheard app name, and plays it: the title grows in and the subtitles follow the voice.",
  },
  docs: {
    kick: "Documents and spreadsheets",
    h2: "The file that leaves is the work",
    lead: "A quotation that goes out under your name, and a workbook someone else has to keep using. Both come back as real files — printed, opened and read back before they are handed over.",
    doc: {
      title: "A page in the reader's language — Thai, English, Chinese",
      body: "Ask for **\"a quotation for the website job\"** and it picks the page standard that language prints to, not a generic web page. **Thai**: TH Sarabun New at the official size, a 30 mm binding edge, พ.ศ. dates, withholding stated rather than deducted, the total again in words. **English**: one-inch margins, decimal-numbered sections, the block letter. **Chinese**: the GB/T 9704-2012 page with its 公文 headings and the parts of a 函. Then it prints the page and reads the printed file back — fonts embedded, no row clipped at a page edge, contents numbers taken off the print — and nothing on it says Aetox.",
      chips: ["TH Sarabun New · A4", "GB/T 9704-2012", "ISO 2145 sections", "Printed and read back"],
      captions: ["Thai · ใบเสนอราคา", "English · report", "中文 · 函"],
      alts: [
        "A Thai quotation printed on one A4 page: item lines with right-aligned amounts, 7% VAT and the total repeated in baht words",
        "Page 1 of an English report in the report layout: the cover with its title and summary",
        "A Chinese 函 printed on one A4 page: 發文字號, 主送機關, the body and 成文日期",
      ],
    },
    sheet: {
      title: "A workbook someone else can keep using",
      body: "Numbers go in as numbers, so `SUM` returns a total and dates sort; a value starting with `=` becomes a live formula, and a chart is drawn from the table. And when the workbook already exists, it opens **that file** and works on it — a styled range, rows inserted or sorted, a validation rule, a conditional highlight, the formulas it really holds — leaving what you did not ask about alone, instead of rebuilding the sheet and handing back a photograph of it.",
      chips: ["SUM that adds up", "Charts and live formulas", "Format, rows, validation", "Edits the file you already have"],
      addr: "quote-sheet.xlsx",
      alt: "The workbook open in Excel: item lines, a SUM total and a VAT row computed by formula",
    },
    note: "Both halves are this project's own template and writer, filled and printed — nothing was redrawn for this page.",
  },
  uses: {
    h2: "Let Aetox handle the work you repeat every day, on your machine, not in someone's cloud",
    prev: "Previous",
    next: "Next",
    cards: [
      {
        title: "Receipts",
        body: "A folder of receipts becomes a real Excel file. It reads the text in the images itself, Thai and English, so dates sort and SUM works. Images never leave your machine.",
        alt: "Aetox reading text out of an image and answering in text",
      },
      {
        title: "Video and audio",
        body: "A two-hour meeting becomes a summary that says which minute each thing happens at. It transcribes on your machine, reads text on screen too, and translates a clip in a language you do not know.",
        alt: "Aetox transcribing a clip with Thai translation and timestamps",
      },
      {
        title: "Meeting room",
        body: "Write the agenda first, record with pause and resume, and keep the original audio with a transcript and a summary that says who said what at which minute. It transcribes on your machine.",
        alt: "A recorded meeting's summary: the topics and the decision, each with the minute it was said at, and two to-dos with who does them and by when",
      },
      {
        title: "The web",
        body: "It opens a real page in its own window, reads it, then clicks, types, picks from dropdowns and submits the form while you watch, and can stop it at any moment.",
        alt: "Aetox driving a real browser inside the app with five tabs open",
      },
      {
        title: "Research",
        body: "“Find 20 CRMs Thai SMEs can actually use and build me a comparison spreadsheet.” 6 minutes 51 seconds later there was a 20-row .xlsx, sorted by price, every row carrying the link it took the number from.",
        alt: "",
      },
      {
        title: "Automation",
        body: "Say it in plain language, get an n8n workflow wired through every node. It hooks to the n8n or Windmill you run yourself, hits real errors, reads what the system said, and retries until it passes.",
        alt: "An eleven-node n8n workflow Aetox built on its own",
      },
      {
        title: "Git",
        body: "Twenty-five changed files, one sentence: it groups them into commits that belong together, writes each message, and you tick what goes in. Or commit by hand: the panel shows every diff either way.",
        alt: "The Git panel splitting 25 changed files into 3 commit groups, each with a written message and per-file tick boxes",
      },
      {
        title: "Code map",
        body: "Open a project of 741 files and see it as a map: every dot a file sized by how much it is imported, every line an import. Ask which file is the largest and it opens it on the desk.",
        alt: "A force-directed map of 150 of a project's 741 files, dots sized by import count, beside the chat listing the largest source files",
      },
      {
        title: "Team",
        body: "Tell the assistant what you want. It does the work itself, or hands the whole job to a team, a department or the whole company you appointed, in your own words, and reports back in the same chat. The work shows as one tree. Stop any row, answer a question right where it was asked.",
        alt: "Aetox's team room: the assistant on camera as CEO, waiting on the content team's head, who is at work",
      },
      {
        title: "Install by asking",
        body: "Paste an MCP link, a claude mcp add line, a GitHub page or just a name. It finds the official server, checks whether it needs a key or a sign-in, and shows a card. Nothing installs until you press it.",
        alt: "The Playwright MCP install card: source npm, the command it will run, no key needed, who gets it, and an Install button waiting to be pressed",
      },
      {
        title: "In the terminal",
        body: "The Code desk without the window: type aetox in any project folder. The work prints above the input, approvals are answered in place, and it shares keys, chats and memory with the app. A download of its own for Windows and macOS.",
        alt: "The aetox console in Windows Terminal: a code search and an edit, then a card asking to run npm test above the input",
      },
    ],
    researchStats: {
      label: "Numbers from that job",
      items: [
        { unit: "min", k: "from command to file" },
        { unit: "times", k: "tools picked up" },
        { unit: "rows", k: "in the spreadsheet" },
        { unit: "rows", k: "left blank, with the reason" },
      ],
    },
  },
  pricing: {
    h2: "Free. Choose who does the thinking",
    p: "The program costs nothing: no subscription of ours, no paid tier, no account to sign up for. You only choose which model thinks for you, and you can switch mid-conversation. Free to use, but no free cloud models are included: real work needs a model, whether an account or key you already have, or one running on your machine.",
    all: "See all providers",
    local: {
      title: "Run it on your own machine",
      price: "Free",
      sub: "no key needed",
      points: [
        "Connects to the Ollama or LM Studio you already have",
        "What you type never leaves the machine",
        "Keeps working if the internet drops",
      ],
      who: "Best for everyday work · data that must not leave the organisation",
    },
    provider: {
      title: "Use a provider you trust",
      price: "Pay as you go",
      sub: "{PROVIDERS} providers",
      points: [
        "You pay them for what you use. We add no markup",
        "Switch provider or model mid-conversation and the context follows",
        "Your machine talks to them directly, never through us",
      ],
      who: "Best for hard jobs · work that needs the largest models",
      more: "+{PROVIDERS_MORE}",
    },
    note: "**No need to decide yet.** Open the app and its guide right after install. When you want it to do the work, connect a model: an account or key you already have, or a local model through Ollama or LM Studio.",
  },
  weight: {
    h2: "Nothing is loaded that the job doesn't use.",
    p: "Your profile rides with every request; what the system knows beyond it is kept in parts, and a part loads when your message names it. Skills and tools stay as names until something opens one. A helper reads in its own context. All of it under one rule: nothing is loaded that the job doesn't use. What comes back is an answer about what you asked, not a recital of everything it knows.",
    benchLabel: "Disk used after install, shorter is better",
    aetoxType: "AI agent",
    cometType: "AI assistant",
    foot: "Smaller than Claude Code **2×** · Cursor **6×** · VS Code **8×**, rounded to whole numbers. Different categories, of course: a CLI has no window and an IDE is a tool for a different job; the fair comparison is the disk each takes on a machine like yours. Competitors measured 27 Jul 2026, Aetox {RELEASED_DATE_EN} on v{RELEASED_VERSION} for Windows, both files. Method in [BENCHMARK.md](https://github.com/Mikedev115/Aetox/blob/main/docs/reports/BENCHMARK.md). Test counts and runtime figures retain the dates in the README.",
    kpis: [
      { unit: "MB", k: "Disk on Windows", s: "Two files · installer {INSTALLER_MB} MB" },
      { unit: "tests", k: "Pass before release", s: "Go {TESTS_GO} · UI {TESTS_UI}" },
      { v: "{CTX_HELPERS}", unit: "tokens", k: "Context at the end of a real session", s: "190k when the main agent reads it all · 4 Oct 2026" },
      { unit: "tools", k: "In the model's hands from install", s: "About {TOKENS_PER_REQUEST} tokens per request" },
    ],
  },
  safety: {
    h2: "No server of ours in the middle",
    sub: "History and files stay on the machine doing the work. No usage statistics, no account. A cloud model receives what is sent to it, straight from your machine. Web search, connected services and online speech still use the network when the model runs locally.",
    cards: [
      {
        title: "Your conversations and files stay here",
        body: "Stored on your machine alone, searchable in Thai and English, exportable as a file whenever you want out. If you run a local model with Ollama or LM Studio, it can be cut off from the internet entirely.",
      },
      {
        title: "Keys are encrypted, key stores are locked",
        body: "API keys live in their own file, encrypted on Windows, macOS and Linux (a Linux machine with no keyring keeps that file readable by your user only) and stripped from logs. And it cannot open `.ssh` `.aws` `.gnupg`, the Windows credential store, the macOS Keychain, Linux keyrings or any browser profile. Refused at the door, in every mode.",
      },
    ],
    more: "Learn more",
    scope:
      "On scope, let us be precise: with a project open it works inside that folder plus the ones you added. With no project open it sees the whole machine, and the files it writes land in that session's output folder. How often it asks first depends on the permission level you pick; publishing anything outside is asked about unless you chose Full access, and every command is logged. These rules are checks inside Aetox's own code, not an operating-system sandbox: if the machine holds data you cannot lose, use an API key dedicated to Aetox and run it in a VM or Windows Sandbox.",
  },
  work: {
    h2: "Real work, not staged demos",
    sub: "Every number on this page comes from a job that actually ran, with a log you can read back.",
    crm: {
      addr: "crm-compare.xlsx",
      cap: "2 agents · 42 tool calls · 20 rows · 15 Aug 2026",
      title: "Twenty CRMs Thai SMEs can actually use, compared in one spreadsheet",
      body: "The six blank cells are the most trustworthy part. Where a vendor only quotes on request, it left the cell empty and wrote the reason beside it. A table with no blanks is a table that guessed.",
    },
    n8n: {
      addr: "n8n · 11 nodes",
      alt: "An eleven-node n8n workflow Aetox built end to end",
      title: "An eleven-node n8n workflow, wired end to end from one sentence",
      body: "It hit real errors along the way, read what the system said back, fixed and retried until it passed, then wrote down what it still could not verify.",
    },
    video: {
      addr: "youtube · 1:07",
      alt: "A web page Aetox wrote as a file and opened in its own browser",
      title: "A web page from one sentence, on video",
      body: "One minute and seven seconds of the real app building a page. More pages it has built are in the [case studies](CASE_STUDIES_URL).",
    },
  },
  faq: {
    h2: "Questions people ask before downloading",
    sub: "Straight answers, including the things it still does not do well.",
    items: [
      {
        q: "How is this different from asking an AI on the web",
        a: [
          "A web assistant answers your question and you go do the rest yourself. Aetox finishes the job. Because it is on your machine, it can open real files, write real files, open real websites and click real buttons.",
          "What you get back is a file in your folder, not text in a chat box you have to copy and paste onwards.",
        ],
      },
      {
        q: "Do I need to know how to code",
        a: [
          "No. You type in plain language what you want, and it handles the rest. There is an assistant door set aside for work that is not coding.",
          "To be honest, the 8 built-in presets lean toward web and code work. For anything else you command it in plain language as usual, and keep the instructions that work to reuse yourself.",
        ],
      },
      {
        q: "How safe is my data",
        a: [
          "Conversations and work files live on your machine alone. We have no middle server, keep no usage statistics, and there is no account. With a local model the data never leaves your machine.",
          "If you enter another provider's key, what you type goes from your machine to them directly, not through us. The key is kept in its own file, stripped from the log, and encrypted: by Windows DPAPI on Windows, with a key held in the Keychain on macOS, or in the desktop's keyring on Linux. A Linux machine with no keyring keeps the file readable by your user only, not encrypted.",
        ],
      },
      {
        q: "What can it access on my machine",
        a: [
          "With a project open, it stays in that folder plus the ones you added. With no project open, it sees the whole machine, and the files it writes land in that session's output folder.",
          "What it can never open in any mode is the key and password stores: `.ssh` `.aws` `.gnupg`, the Windows credential store, the macOS Keychain, Linux keyrings and every brand's browser profile. How often it asks first depends on the permission level you pick; publishing anything outside is asked about unless you chose Full access, and every command is logged.",
          "These rules are checks in Aetox's own code, not an operating-system sandbox. On a machine with data you cannot lose, give Aetox an API key of its own and run it in a VM or Windows Sandbox.",
        ],
      },
      {
        q: "How much does it cost",
        a: [
          "The program is free. No subscription of ours, no paid tier, no account to sign up for.",
          "With a local model there is no cost at all. With another provider's key, you pay them for what you use. We are not in the middle and add nothing on top.",
        ],
      },
      {
        q: "Is it open source",
        a: [
          "No. Aetox is free to use, install on as many machines as you like and use for commercial work, but the licence forbids modifying, redistributing, rebranding or selling it. Skills, agents, prompts and MCP servers you write yourself are yours, and you can sell them.",
          "Source in the public repo stops at v1.7.0 and stays there to read and audit. Later releases ship as installers only, so the build you run has no source to read.",
          "What you can check without source: every release has a `checksums.txt` with each file's SHA-256, signed with the app's update key, and builds after 21 Oct 2026 include an `sbom.txt` listing every Go module and web package that went in. The Microsoft Store build is signed by Microsoft.",
        ],
      },
      {
        q: "How powerful does my machine need to be",
        a: [
          "The program takes {DISK_MB} MB on Windows, in two files: the window and its engine. The Mac app takes {MAC_DISK_MB} MB, because it carries both processor types. Any ordinary machine opens it comfortably.",
          "What takes the power is the model. To run a local model yourself you should have a decent amount of RAM to spare. With another provider's key, your machine barely has to work at all.",
        ],
      },
      {
        q: "Is there a scheduler",
        a: [
          "Yes. You can schedule an Aetox chat to run on its own, and see every scheduled job in the command center. Jobs run while Aetox is open; a run missed while the machine was off happens once when you open the app again. For work that must keep running with the machine off, n8n or Windmill is still the better fit.",
        ],
      },
      {
        q: "If I do not like it, how do I uninstall",
        a: [
          "Windows: Settings › Apps. macOS: drag Aetox Harness from Applications to the Trash. Linux: `sudo apt remove aetox`, or delete the folder you unpacked. There is no account to go delete.",
          "Your chats and settings stay on your machine, in the Aetox data folder, until you delete that folder yourself.",
        ],
      },
      {
        q: "Which systems does it run on",
        a: [
          "Windows, macOS and Linux. Windows 10 or later, 64-bit; macOS 12 or later on Apple silicon or Intel; Ubuntu 22.04+ or Debian 12+, 64-bit.",
          "Windows: the installer, the Microsoft Store, winget, Scoop or a portable zip. macOS: open the `.dmg` and drag Aetox Harness to Applications. Linux: the `.deb` or the portable tarball.",
          "The Mac app is not notarized by Apple yet, so macOS says it could not verify it. Open **System Settings › Privacy & Security** and press **Open Anyway**, once.",
          "On macOS, allow Microphone for dictation, calls and meetings, and Accessibility and Screen Recording for computer use, when macOS asks.",
          "Not on Linux yet: computer use, reading aloud, meeting recording, the companion outside the app window, asking from a screen region, and starting at login.",
        ],
      },
    ],
  },
  cta: {
    h2: "Run your model on Aetox",
    p: "Install, connect the model you already use, give it a job you know well, and compare. No card, no subscription.",
  },
  // One entry per page of the site (lib/site.ts PAGES). `title` and `sub` open
  // the page; `meta` is the <title> and description. The home page uses `meta`
  // at the top of this file instead.
  pages: {
    features: {
      title: "What it does",
      sub: "Code, Assistant, teams, the studio and the models it runs on, then eleven jobs Aetox does on its own, each one a real run with a real file at the end.",
      metaTitle: "What Aetox harness does: receipts, research, browsers, code, video",
      metaDescription: "The jobs Aetox handles on its own on your computer: reading receipts into Excel, research across twenty sites, driving real websites, Git, code maps, video, and what each one looks like.",
      all: "See everything it does",
    },
    pricing: {
      title: "Pricing",
      sub: "The program is free. You only choose who does the thinking: a model on your own machine, or a provider you already pay.",
      metaTitle: "Aetox harness pricing: free, with a local model or your own key",
      metaDescription: "Aetox costs nothing and has no subscription. Run a local model with Ollama or LM Studio for free, or bring a key from one of {PROVIDERS} providers. Runs on Windows, macOS and Linux.",
      teaser: {
        h2: "Free. Choose who does the thinking",
        p: "No subscription, no paid tier, no account. Run a local model for nothing at all, or bring a key you already have, and switch mid-conversation.",
        local: "with Ollama or LM Studio",
        provider: "supported, your own key",
        btn: "See pricing",
      },
    },
    safety: {
      title: "Safety",
      sub: "No server of ours in the middle, no usage statistics, no account. What it can and cannot touch on your machine, spelled out.",
      metaTitle: "Aetox harness safety: your data never has to leave your machine",
      metaDescription: "How Aetox keeps conversations, files and API keys on your machine: no middle server, encrypted keys, credential stores refused at the door, every command logged and every write asked first.",
      more: "Read about safety",
      policies: "The policies in full",
      policiesSub: "The privacy policy on this site is the one registered with the Microsoft Store listing. The license and third-party notices are in the app repo.",
    },
    supporters: {
      title: "Aetox harness supporters",
      sub: "People who choose to support Aetox harness and allow their name to be shown here.",
      metaTitle: "Aetox harness supporters",
      metaDescription: "The people supporting Aetox harness, with the total confirmed support recorded for the project.",
      total: "Total support",
      totalSub: "Calculated from confirmed contributions",
      promptPay: "Support with PromptPay",
      promptPayTitle: "Scan to support Aetox harness",
      promptPaySub: "Scan this QR code with a Thai banking app.",
      promptPayAlt: "PromptPay QR code to support Aetox harness",
      list: "Supporters",
      anonymous: "Anonymous",
    },
    work: {
      title: "Real work",
      sub: "Three jobs that actually ran, with the log to read back, not staged demos.",
      metaTitle: "Real work done by Aetox harness: CRM research, n8n, a web page on video",
      metaDescription: "Jobs Aetox ran for real: twenty CRMs compared in one spreadsheet, an eleven-node n8n workflow wired from one sentence, and a web page built on video. Every number comes from a log.",
      more: "See the real work",
      cases: "Browse the case studies",
      casesSub: "More pages and files Aetox has built, kept as they came out, in the app repo's case studies.",
    },
    docs: {
      title: "Aetox docs",
      sub: "Setup, the desks, memory and updates — the pages a person reads before the first job and after the first surprise.",
      metaTitle: "Aetox docs: install, setup and troubleshooting",
      metaDescription: "Nine pages of Aetox documentation in English and Thai: install, first run, connecting a model, the Code desk, teams, memory and skills, updating and fixing.",
    },
    faq: {
      title: "Questions",
      sub: "Straight answers on what it is, what it costs, what it can reach, and how to get rid of it.",
      metaTitle: "Aetox harness FAQ: cost, safety, hardware, uninstall",
      metaDescription: "Answers on how Aetox differs from a web AI, whether you need to code, how safe your data is, what it can access, what it costs, what machine it needs, and how to uninstall.",
    },
    download: {
      title: "Download Aetox for Windows, macOS and Linux",
      sub: "Pick your system. Connect a model you already use or a local one, and run your first job. No card, no account of ours.",
      metaTitle: "Download Aetox harness for Windows, macOS and Linux: installer, .dmg, .deb, Aetox CLI",
      metaDescription: "Download Aetox for Windows 10+ ({INSTALLER_MB} MB installer), macOS 12+ ({MAC_DMG_MB} MB universal .dmg) or Ubuntu 22.04+ and Debian 12+ (.deb or portable tarball). Free.",
      setup: "Download the installer",
      store: "Microsoft Store",
      os: {
        windows: { title: "Windows", body: "Windows 10 or later, 64-bit. A {INSTALLER_MB} MB installer, or the Microsoft Store.", note: "The installer is not code-signed yet. If SmartScreen says \"Windows protected your PC\", press **More info → Run anyway**. The Store copy shows no warning." },
        macos: { title: "macOS", body: "macOS 12 or later, Apple silicon and Intel in one file, {MAC_DMG_MB} MB. Open the `.dmg` and drag Aetox Harness to Applications; there it updates itself. The Mac build is v{MAC_VERSION}.", button: "Download the .dmg", note: "Not notarized by Apple yet: macOS says it could not verify the app. Open **System Settings › Privacy & Security** and press **Open Anyway**, once." },
        linux: { title: "Linux", body: "Ubuntu 22.04+ or Debian 12+, 64-bit, about 41 MB as a `.deb`. The portable tarball unpacks anywhere you can write and updates itself.", button: "Download the portable tarball", deb: "The .deb on Releases", note: "Not on Linux yet: computer use, reading aloud, meeting recording, the companion outside the app window, asking from a screen region, and starting at login." },
      },
      waysTitle: "Other ways on Windows",
      copy: "copy",
      copied: "copied",
      copyLabel: "Copy the winget command",
      facts: [
        { k: "Current version", s: "Read from GitHub Releases at build time" },
        { k: "Windows installer", s: "{DISK_MB} MB on disk after install, two files" },
        { k: "Systems", s: "Windows, macOS and Linux" },
      ],
      ways: [
        {
          title: "Installer",
          body: "One `.exe`. It installs to Program Files with a Start-menu shortcut. The app checks for a new release once a day. Press **Download the update**, then **Restart to update**, right inside the app.",
        },
        {
          title: "Microsoft Store and winget",
          body: "Microsoft signs the package, so there is no warning to click past, and Windows keeps it updated. Install from the Store page or paste the command above into PowerShell.",
        },
        {
          title: "Scoop or a portable zip",
          body: "Rather not install? Unzip and keep both files together, or use Scoop for the app and the CLI. Every file and its release notes are on [GitHub Releases](RELEASES).",
        },
      ],
      cli: {
        title: "Aetox in the terminal",
        body: "The Code desk as a full-screen console: type `aetox` in any project folder, watch the work land above the input, answer approvals in place. A download of its own, apart from the app, with no administrator rights needed. Windows: an installer that adds itself to PATH. macOS: unpack it and run `./aetox-cli/aetox path add` once.",
        button: "Aetox CLI for Windows",
        buttonMac: "Aetox CLI for macOS",
        note: "Open a new terminal after installing and type `aetox` · Windows: remove it from Settings → Apps → Aetox CLI; not code-signed yet, so SmartScreen asks once · macOS: `aetox path remove`, then delete the folder",
      },
      oneChannel: {
        title: "Pick one channel and stay with it",
        body: "The Store copy and the installer copy are two separate Aetox apps on the same machine, with separate settings, history, memory and keys. To switch channels, uninstall the old one first.",
      },
      uninstallTitle: "If you do not like it",
      uninstallBody: "Windows: Settings › Apps. macOS: drag Aetox Harness from Applications to the Trash. Linux: `sudo apt remove aetox`, or delete the folder. Your conversations and output folders are plain files you can keep or delete.",
    },
  },
  footer: {
    tag: "Built by one person who uses it for real work every day.",
    site: "Site",
    project: "Project",
    releases: "Releases",
    policies: "Policies",
    privacy: "Privacy policy",
    license: "License",
    third: "Third-party notices",
    contact: "Contact",
    mail: "Business and partnerships",
    rights: "All rights reserved",
  },
  providers: {
    title: "All supported providers",
    localTitle: "Run on your own machine",
    localSub: "Free, no key · prompt never leaves the machine",
    provTitle: "Use a provider you trust",
    provSub: "Enter a key for one you already have, or log in with GitHub Copilot · ChatGPT · OpenRouter · talk straight from your machine to them, not through us.",
    foot: "Click a name to see each provider's details · plus any OpenAI-compatible endpoint of your own · switch at any time, no lock-in",
    close: "Close",
  },
  lightbox: { label: "Expanded image", close: "Close" },
};
