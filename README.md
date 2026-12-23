# aetox-landing

แลนดิ้งเพจของ [Aetox](https://github.com/Mikedev115/Aetox) — SvelteKit (Svelte 5) prerender เป็นไฟล์นิ่งทั้ง 90 หน้า แล้ว GitHub Actions เอาขึ้น Cloudflare Pages ที่
<https://aetox-landing.pages.dev/> (อังกฤษ) และ <https://aetox-landing.pages.dev/th/> (ไทย) · มีสำเนาไว้บน GitHub Pages ที่ <https://mikedev115.github.io/Aetox-landing/> เพราะ APK ที่ปล่อยแล้วอ่าน `mobile-latest.json` จากที่นั่น

แยกออกมาจากรีโปแอปตั้งแต่ 11 ก.ย. 2026 เพื่อให้คนที่ fork แอปไม่ต้องได้เว็บการตลาดติดไปด้วย และให้เว็บปล่อยได้โดยไม่ต้องผ่าน CI ของแอป

## รัน

```bash
npm install
npm run dev        # http://localhost:5173/
npm run build      # เขียนไฟล์นิ่งลง build/
npm run preview    # เสิร์ฟ build/ ให้ดูแบบเดียวกับที่ Pages ได้
npm run check      # svelte-check
```

ตอน dev และ Cloudflare Pages เสิร์ฟจากโดเมนราก (ไม่มี path นำหน้า) — ค่าอยู่ที่เดียวใน `vite.config.ts` และ `src/lib/base.ts` อ่านกลับมาใช้ · งาน mirror บน GitHub Pages ตั้ง `GITHUB_PAGES=1` ระหว่าง build จึงได้ base `/Aetox-landing` ตาม project site

## โครงสร้าง

เว็บเป็นหลายหน้า ไม่ใช่หน้าเดียวยาว ๆ — แนวเดียวกับ chatgpt.com: เมนูบนทุกอันคือหน้าของตัวเอง หน้าแรกเล่าเรื่องแบบย่อแล้วชี้ไปหน้าเต็ม ตัวติดตั้งรวมอยู่ที่ `/download/` ที่เดียว นโยบายอยู่ใน footer

```
/            ภาพรวม — Hero · 3 โหมด · teaser ของ features/pricing/safety/work · CTA
/features/   งานทั้ง 11 อย่างเป็นตาราง
/pricing/    สองเส้นทาง + ผู้ให้บริการ + กราฟน้ำหนัก + KPI
/safety/     การ์ดความปลอดภัย + ขอบเขตการเข้าถึง + ลิงก์นโยบายทั้งหมด
/work/       งานจริง 3 ชิ้น + case studies
/faq/        คำถามทั้งหมด
/docs/       เอกสาร 20 หน้า — เริ่มต้น · ใช้งาน · ปรับให้เป็นของคุณ · ดูแล (เนื้อหาอยู่ที่ lib/docs/*.ts)
/download/   Store · winget · GitHub Releases · รุ่น/ขนาด · การถอน
/privacy/    นโยบายความเป็นส่วนตัว
```

ทุกหน้ามีคู่ภาษาไทยที่ `/th/…` และภาษาจีนที่ `/zh/…` เหมือนกันหมด · ปุ่มภาษาในหัวเว็บเป็นเมนูเดียวที่ listing ทุกภาษา (เลือกแบบ C ในข้อเสนอ 27 ต.ค. 2026)

```
src/routes/+layout.svelte   Shell: Header · Footer · lightbox · provider dialog · อ่าน data.t/data.lang จาก +layout.server.ts
src/routes/                 หน้าละไฟล์: +page.svelte (en) · th/+page.svelte · zh/+page.svelte · docs/[slug] + llms.txt
src/lib/route.ts            path → หน้า/lang/slug · src/lib/head.ts = title/canonical/hreflang/OG ของทุกหน้า
src/lib/lang.ts             path → ภาษา · ตัด base path ออกก่อนเสมอ
src/globals.css             design tokens + สไตล์ทั้งหมด (ธีมมืดเป็นค่าเริ่มต้น, สว่างผ่าน data-theme)
src/lib/components/         Landing.svelte = หน้าแรก · pages/ = หน้าละไฟล์ · section ละไฟล์ · ui/ dialogs/ icons/
src/lib/i18n/               en.ts เป็นฐาน · th.ts และ zh.ts ต้องมีคีย์ครบเท่ากัน (TypeScript บังคับ) · privacy-*.ts คือหน้าละภาษา · pages.* คือหัวหน้าและ meta ของแต่ละหน้า
src/lib/site.ts             PAGES + pagePath() กำหนดว่ามีหน้าอะไรบ้าง · ลิงก์นอกทุกอันที่เดียว (Store, winget, GitHub, อีเมล, วิดีโอ) · assetLang() บอกว่าวิดีโอ/ภาพชุดไหนใช้กับภาษาไหน
src/lib/version.ts          ดึงเลขรุ่นจาก GitHub Releases ตอน build — ที่นี่ไม่มีสำเนาเลขรุ่น
static/assets/              ภาพและวิดีโอของแอป (ดูหัวข้อ "ภาพและวิดีโอ") · og.png · promptpay-qr.png
```

## เอกสาร · docs

`/docs/` เป็นโซนของเว็บนี้เอง ไม่ใช่เว็บที่สอง — หัวเว็บ ท้ายเว็บ ธีม และปุ่มสลับภาษาจึงเป็นชุดเดิม เนื้อหาเป็นข้อมูลใน `src/lib/docs/en.ts`, `src/lib/docs/th.ts` และ `src/lib/docs/zh.ts` — สามฉบับต้องมีหน้าและ block เท่ากัน (`node` เทียบโครงได้ด้วยสคริปต์เดียว ดู "เอกสาร" ด้านล่าง) ไม่มี markdown ถูกแปลงตอน build: หน้าเว็บวาดจาก block ในไฟล์นั้น และปุ่ม "คัดลอกหน้านี้" กับ `build/llms.txt` สร้าง Markdown จาก block ชุดเดียวกัน (`src/lib/docs/md.ts`)

- เพิ่มหน้า: ใส่ object ใน `pages` ของทั้งสามภาษา — en.ts, th.ts **และ** zh.ts — แล้วใส่ slug ใน `groups` ของทั้งสามไฟล์ (เทียบโครงด้วยสคริปต์ใน `package.json`) — route, เมนู, ค้นหา, ปุ่มก่อน/ถัดไป เกิดขึ้นเอง
- ตัว block ที่ใช้ได้: `p` `h2` `h3` `ul` `ol` `steps` `code` `cmds` `note` `table` `cards` `dl` (นิยามอยู่ใน `src/lib/docs/types.ts`)
- มาร์กอัปในข้อความใช้ของเว็บเดิม — `**หนา**` `` `โค้ด` `` `[ข้อความ](url)` — บวก `[ข้อความ](docs:slug)` สำหรับลิงก์ไปหน้าอื่นในโซนเดียวกัน
- `src/routes/llms.txt/+server.ts` คือดัชนีโซนนี้สำหรับเอเจนต์ สร้างจากรายการหน้าเดียวกันเสมอ (prerender เป็น text/plain)
- เนื้อหาต้องมาจากของจริง: วิซาร์ดเปิดครั้งแรก ระดับสิทธิ์ และ path ต่าง ๆ อ่านจากโค้ดแอป (`desktop/frontend/src/lib/Onboarding.svelte`, `internal/config/config.go`) ไม่ใช่จากการเดา

เพิ่มหน้าใหม่: ใส่คีย์ใน `PAGES` ของ `src/lib/site.ts` → เพิ่ม `pages.<key>` ใน en.ts/th.ts/zh.ts → เขียน `src/lib/components/pages/<Key>Page.svelte` → วาง `+page.svelte` ใน `src/routes/<key>/`, `src/routes/th/<key>/` และ `src/routes/zh/<key>/` เมนูบน footer และปุ่มสลับภาษาจะรู้จักหน้านั้นเอง · หน้าใหม่ที่ไม่มีใน `PAGES` จะถูกมองว่าเป็น 404

## ดีไซน์

ภาษาภาพตั้งแต่ 20 ก.ย. 2026 ถอดมาจาก tryprofound.com: พื้นดำล้วน หมึกเดียว (#edf2f5) เส้นขอบสีเดียว (#232323) ที่วาดทุกกรอบ หัวเรื่อง Inter น้ำหนัก 500 ขนาด 48px tracking -0.0225em ปุ่มสูง 32px มุม 8px คอนเทนเนอร์ 1088px มีเส้นประแนวตั้งสองข้าง ระยะห่างระหว่าง section 120px หัว section ชิดซ้าย การ์ดใหญ่เป็นสี่เหลี่ยมมีขอบ ไม่ถมสี ทั้งหมดอยู่ใน token ต้นไฟล์ `src/globals.css`

สองชิ้นที่เป็น canvas: `src/lib/components/ui/HeroLight.svelte` (ลำแสงหลัง h1 บนหน้าแรก) และ `src/lib/components/Network.svelte` (สนามโหนดจากไอคอน provider ใน sprite + ประโยคที่ค่อยชัดจากเบลอตามการเลื่อน, section สูง 250vh ข้างในติดหนึบ) ทั้งคู่ปิดแอนิเมชันเมื่อ `prefers-reduced-motion`

## ภาพและวิดีโอ

ชุดใหม่ทั้งหมด 13 ต.ค. 2026 (ชุดเดิมจาก 11 ก.ย. ถูกถอดทั้งชุด) แนวคิดจากเว็บใหญ่ (Linear, Cursor, Notion, Raycast, Claude):
hero ตัวเดียวและขยับได้ · วิดีโอเฉพาะหัวข้อหลัก · การ์ดเล็กใช้ภาพ crop เฉพาะแผงที่พิสูจน์ประโยคบนการ์ด ไม่ย่อทั้งหน้าต่าง ·
CTA ท้ายหน้าไม่มีภาพ · การ์ด "ความจำ" ถูกถอด 13 ต.ค. ตามฟีเจอร์ที่ถอดออกจากแอปไปแล้ว (เหลือ 11 การ์ด)

ทุกไฟล์ถ่ายจาก **โรงถ่าย** `D:\Aetox\Aetox\promo` — คอมโพเนนต์จริงของแอปกับข้อมูลในบท ถ่ายซ้ำได้ภาพเดิมทุกครั้ง
ไม่มีชื่อ path หรือคีย์จริงหลุด ทุกไฟล์มีคู่ `-th` / `-en` และกว้างเป็น 2 เท่าของที่วาดบนจอพอดี:

| ไฟล์ | ที่วาง | วาดที่ (CSS px) | ไฟล์ |
|---|---|---|---|
| `hero-*.mp4` + `.webp` (poster) | Hero หน้าแรก | 1008 × 599 | 2016 × 1198 วิดีโอวน ~20 วิ |
| `mode-assist/code/team-*.mp4` + `.webp` | 3 โหมด (เล่นเฉพาะแท็บที่เลือก) | 574 × 359 | 1148 × 718 วิดีโอวน ~13 วิ |
| `uc-*-*.webp` | การ์ดใน carousel / `/features/` | 374 × 271 | 748 × 542 |
| `company-*.mp4` + `.webp` + `.json` | section "บริษัท AI ของคุณ" (ห้องบริษัท 3D, กล้องนิ่ง แพน/ซูมด้วย CSS) | 1008 × 599 | 2016 × 1198 วิดีโอวน ~21 วิ · `.json` = ตำแหน่ง px บน poster ของเอเจนต์ โต๊ะ และโฮโลแกรม สำหรับวางป้าย |
| `cut-*.mp4` + `.webp` | section "สร้างและตัดวิดีโอ" (ห้องตัดต่อข้างแชท, `src/lib/components/VideoCut.svelte`) | 574 × 359 | 1148 × 718 วิดีโอวน ~12 วิ |

วิดีโอเข้ารหัส H.264 ~1.5 Mbit/s (ไฟล์ละ 1–2 MB) เล่นเองแบบปิดเสียง และหยุดอยู่ที่ poster เมื่อ `prefers-reduced-motion`
— `src/lib/components/ui/Frame.svelte` รับ `shot.video` · `src/lib/components/Modes.svelte` สลับวิดีโอตามแท็บ

**ถ่ายใหม่** (ต้องมี Chrome และ ffmpeg ที่มี `h264_nvenc`; สคริปต์ชี้ไปที่ตัวของ CapCut):

```bash
cd D:/Aetox/Aetox/promo && npx vite build && npx vite preview --port 5199   # หรือ preview "studio" ใน .claude/launch.json
node landing/shoot-hero.mjs                 # S01
node landing/shoot-modes.mjs                # S02–S04
node landing/shoot-cards.mjs S05 S09 …      # การ์ด (ไม่ใส่ = ทุกใบ)
node landing/shoot-company.mjs              # ห้องบริษัท 3D → promo/output/shots/company-*
node landing/shoot-cut.mjs                  # S14 ห้องตัดต่อ → cut-*
node landing/shoot-cards.mjs M1             # การ์ดห้องประชุม → M1-* (ก๊อปเป็น uc-meeting-*)
sh landing/cli/shoot.sh 64 21 && node landing/cli/shoot-term.mjs 64 21   # การ์ดเทอร์มินัล (ต้องมี Go)
```

ไฟล์ออกที่ `output/shots/` แล้วก๊อปเข้า `static/assets/` ตามชื่อในตาราง บทของแต่ละช็อตอยู่ใน `promo/src/scenes/landing-*.ts`

โปสเตอร์และภาพนิ่งที่หน้าเว็บใช้เป็น `.webp` ส่วน `.png` ที่ถ่ายได้เก็บไว้เป็นต้นฉบับ (ใหญ่กว่า 5–7 เท่า) ถ่ายใหม่แล้วต้องแปลงก่อนอัปขึ้นเว็บ
ไม่งั้นหน้าเว็บจะยังใช้ภาพเก่า:

```bash
# ทุกโปสเตอร์/การ์ด: png → webp คุณภาพ 90 (company เป็น jpg, ใช้ -quality 78)
for f in static/assets/*.png; do ffmpeg -i "$f" -c:v libwebp -quality 90 -compression_level 6 "${f%.png}.webp"; done
for f in static/assets/company-*.jpg; do ffmpeg -i "$f" -c:v libwebp -quality 78 -compression_level 6 "${f%.jpg}.webp"; done
# doc-* ย่อเป็น 620px ด้วย: ถูกวาดบนจอไม่เกิน 300px (คอลัมน์เดียวบนมือถือ) แต่ PNG จาก PDF กว้าง 1653px
for f in static/assets/doc-*.png; do ffmpeg -i "$f" -vf scale=620:-1:flags=lanczos -c:v libwebp -quality 88 -compression_level 6 "${f%.png}.webp"; done
```

คลิปทุกตัวโหลดเมื่อกรอบของมันเข้าใกล้จอ 600px (`Frame.svelte`) ไม่ได้โหลดตอนเปิดหน้า — หน้าแรกจึงไม่แบก 2.5 MB ตั้งแต่ยังไม่เห็นวิดีโอ

**ห้องตัดต่อ** (`cut-*`) เปิดไฟล์ `.cut` ที่ engine จริงทำไว้ ไม่ได้เขียนมือ: `promo/tools/cutshot` (Go) เปิดทัวร์หน้าจอที่มีเสียงพากย์ด้วย `cutroom.Open`
(ถอดเสียงด้วย whisper.cpp ในเครื่อง) แล้วส่ง ops ใน `tools/cutshot/ops/` ผ่าน journal ทีละชุด ฝั่งเอเจนก่อน ฝั่งคนทีหลัง
`dump` เขียน RoomView กับระดับเสียงลง `promo/src/scenes/cut-*.json` ตัวเลขบนเว็บ (15.2 → 10.2 วิ, 17.5 → 11.1 วิ) จึงมาจากรันนั้น ·
ในเทค คนแก้วลีที่ถอดผิดเองในห้อง op ที่จอส่งออกมาตรงกับ `*-user.json` ที่ engine รันไว้ทุกตัวอักษร (สคริปต์พิมพ์ออกคอนโซล) ·
ไม่เคลมว่าส่งไฟล์ `.cut` ไป Premiere หรือ Resolve ได้ แอปยังไม่ทำ

**การ์ดเทอร์มินัล** (`uc-terminal-*`) ไม่ได้มาจากโรงถ่าย เพราะโรงถ่ายวาดแค่หน้าต่างแอป: `shoot.sh` รันคอนโซลจริง (`internal/tui` ของแอป) กับเอนจินตามบทผ่าน `go test` แล้วเก็บไบต์ที่มันเขียนลงจอ ·
`shoot-term.mjs` เล่นไบต์นั้นใน xterm.js (สี Campbell ของ Windows Terminal, Consolas) แล้ววาดทีละคำตามคอลัมน์ให้ภาษาไทยต่อกันเป็นคำ ·
ตัวคอนโซลมีแต่ภาษาไทย คู่ EN จึงต่างกันแค่ข้อความที่พิมพ์และคำตอบ

**ยังไม่มีภาพ** (กรอบว่างที่บอกเลขช่อง ผ่าน `src/lib/components/ui/Slot.svelte`): S08 n8n (การ์ดออโตเมชั่นและการ์ดงานจริง — ต้องมี n8n จริง) ·
S13 poster ของวิดีโอ YouTube

## ข้อตกลง

- **ตัวเลขทุกตัวมาจากงานจริง** วิธีวัดอยู่ที่ [BENCHMARK.md](https://github.com/Mikedev115/Aetox/blob/main/BENCHMARK.md)
  และที่อยู่ของแต่ละตัวเลขอยู่ที่ [docs/PUBLISHED-NUMBERS.md](https://github.com/Mikedev115/Aetox/blob/main/docs/PUBLISHED-NUMBERS.md) ของรีโปแอป
- **เลขรุ่นไม่ต้องแก้ที่นี่** — build อ่านจาก Releases ล่าสุด · build ออฟไลน์ตั้ง `AETOX_VERSION=1.5.28`
- **นโยบายความเป็นส่วนตัวอยู่ที่รีโปแอป** (`https://mikedev115.github.io/Aetox-Harness/privacy.html`; the old `/Aetox/` path is a 404 since the repo rename) เพราะ URL นั้นจดไว้กับ Microsoft Store — ห้ามย้ายมาที่นี่
- ข้อความใน `src/lib/i18n` ใช้มาร์กอัปย่อได้: `**หนา**` `` `โค้ด` `` `[ข้อความ](url)` — เรนเดอร์โดย `src/lib/components/ui/Rich.svelte`
- ปล่อยรุ่นแอปแล้วอยากให้ป้ายเวอร์ชันอัปเดตทันที: `gh api repos/Mikedev115/aetox-landing/dispatches -f event_type=aetox-release`
