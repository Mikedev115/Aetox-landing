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
/            ภาพรวม — Hero พร้อมแอปบนเวที (4 แท็บ) · การ์ด 6 ใบ · ทางเข้าแต่ละด้าน · CTA
/features/   ทุกด้านแบบเต็ม: ตัวเลข · โหมด · harness · ทีม · ห้องตัดต่อ · เอกสาร · โมเดล · งาน 11 อย่าง
/pricing/    สองเส้นทาง + ผู้ให้บริการ + กราฟน้ำหนัก + KPI
/safety/     การ์ดความปลอดภัย + ขอบเขตการเข้าถึง + ลิงก์นโยบายทั้งหมด
/work/       งานจริง 3 ชิ้น + case studies
/faq/        คำถามทั้งหมด
/docs/       เอกสาร 20 หน้า — เริ่มต้น · ใช้งาน · ปรับให้เป็นของคุณ · ดูแล (เนื้อหาอยู่ที่ lib/docs/*.ts)
/download/   สามระบบน้ำหนักเท่ากัน (`#windows` `#mac` `#linux`) · Store · winget · Scoop · CLI (`#cli`, Windows) · การถอน
             ปุ่มดาวน์โหลดเปลี่ยนตามระบบของผู้อ่าน (`lib/os.ts`, ทดสอบ: `node --test src/lib/os.test.ts`) · ขนาด .dmg อยู่ใน `lib/numbers.ts` สคริปต์ปล่อยรุ่นต้องอัปเดตด้วย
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

## ลองบน svelte-isr · `isr/`

`isr/` รันเว็บเดียวกันด้วย [svelte-isr](https://github.com/Mikedev115/svelte-isr) 0.2.1 โดยใช้คอมโพเนนต์ชุดเดิมใน `src/lib` ทั้งหมด วิธีรันและไฟล์แต่ละตัวอยู่ใน [isr/README.md](isr/README.md)
**เว็บจริงยังเป็นไฟล์นิ่งจาก SvelteKit** เพราะ Cloudflare Pages รันเซิร์ฟเวอร์ไม่ได้ ส่วน svelte-isr ต้องมีเครื่องของตัวเอง

- ตรวจ 26 ธ.ค. 2026: ข้อความ ลิงก์ meta และ `lang` ตรงกับ SvelteKit ครบ 90 หน้า
- `/docs/install/` บนมือถือเน็ตช้า (ค่ากลาง 11 รอบ): ปุ่มกดได้ 1.9 วิ เทียบกับ 2.8 วิ · JavaScript 34 KB เทียบกับ 137 KB · แต่ `/th/` โหลดครบช้ากว่า SvelteKit (4.0 กับ 3.0 วิ)
- แก้ `src/lib` แล้วต้องดูสองอย่าง: คอมโพเนนต์ที่กดได้ใน `/docs/` ต้องมีชื่อใน `isr/shims/islands.js` และของใหม่จาก `$app/…` ต้องมีตัวแทนใน `isr/shims/`

## เอกสาร · docs

`/docs/` เป็นโซนของเว็บนี้เอง ไม่ใช่เว็บที่สอง — หัวเว็บ ท้ายเว็บ ธีม และปุ่มสลับภาษาจึงเป็นชุดเดิม เนื้อหาเป็นข้อมูลใน `src/lib/docs/en.ts`, `src/lib/docs/th.ts` และ `src/lib/docs/zh.ts` — สามฉบับต้องมีหน้าและ block เท่ากัน (`node` เทียบโครงได้ด้วยสคริปต์เดียว ดู "เอกสาร" ด้านล่าง) ไม่มี markdown ถูกแปลงตอน build: หน้าเว็บวาดจาก block ในไฟล์นั้น และปุ่ม "คัดลอกหน้านี้" กับ `build/llms.txt` สร้าง Markdown จาก block ชุดเดียวกัน (`src/lib/docs/md.ts`)

- เพิ่มหน้า: ใส่ object ใน `pages` ของทั้งสามภาษา — en.ts, th.ts **และ** zh.ts — แล้วใส่ slug ใน `groups` ของทั้งสามไฟล์ (เทียบโครงด้วยสคริปต์ใน `package.json`) — route, เมนู, ค้นหา, ปุ่มก่อน/ถัดไป เกิดขึ้นเอง
- ตัว block ที่ใช้ได้: `p` `h2` `h3` `ul` `ol` `steps` `code` `cmds` `note` `table` `cards` `dl` (นิยามอยู่ใน `src/lib/docs/types.ts`)
- มาร์กอัปในข้อความใช้ของเว็บเดิม — `**หนา**` `` `โค้ด` `` `[ข้อความ](url)` — บวก `[ข้อความ](docs:slug)` สำหรับลิงก์ไปหน้าอื่นในโซนเดียวกัน
- `src/routes/llms.txt/+server.ts` คือดัชนีโซนนี้สำหรับเอเจนต์ สร้างจากรายการหน้าเดียวกันเสมอ (prerender เป็น text/plain)
- เนื้อหาต้องมาจากของจริง: วิซาร์ดเปิดครั้งแรก ระดับสิทธิ์ และ path ต่าง ๆ อ่านจากโค้ดแอป (`desktop/frontend/src/lib/Onboarding.svelte`, `internal/config/config.go`) ไม่ใช่จากการเดา

เพิ่มหน้าใหม่: ใส่คีย์ใน `PAGES` ของ `src/lib/site.ts` → เพิ่ม `pages.<key>` ใน en.ts/th.ts/zh.ts → เขียน `src/lib/components/pages/<Key>Page.svelte` → วาง `+page.svelte` ใน `src/routes/<key>/`, `src/routes/th/<key>/` และ `src/routes/zh/<key>/` เมนูบน footer และปุ่มสลับภาษาจะรู้จักหน้านั้นเอง · หน้าใหม่ที่ไม่มีใน `PAGES` จะถูกมองว่าเป็น 404

## ดีไซน์

ตั้งแต่ 24 ธ.ค. 2026 เว็บใช้พาเลตต์ **Graphite** ของแอปทั้งสองโทน (`graphite` / `graphite-light` ใน `desktop/frontend/src/styles/theme.css` ของรีโปแอป)
หน้าเว็บกับภาพแอปที่วางอยู่บนมันจึงเป็นสีเทาชุดเดียวกัน (ก่อนหน้านี้เป็นภาษาภาพจาก tryprofound.com: ดำล้วน เส้นขอบบาง เส้นประสองข้าง)

- ไม่มีสีเน้น หมึกคือสีเน้น สีอื่นมีไว้บอกสถานะ (`--ok`) กับปุ่มเสียง (`--voice`) เท่านั้น
- ความลึกมาจากการ์ด (`--bg-card`) ที่ต่างจากพื้น (`--bg`) หนึ่งขั้น ทั้งโทนมืดและสว่าง ไม่ใช้ตารางเส้นบาง
- มุมการ์ด 20px ปุ่ม 10px หัวเว็บเป็นแผงลอย คอนเทนเนอร์ 1240px หัวเรื่องหนา 600 · ไทยกับจีนไม่ใช้ letter-spacing
- **ภาพแอปทุกภาพต้องมีสองโทน** หน้าโทนสว่างไม่โชว์ภาพแอปโทนมืด: ภาพนิ่งใส่คู่กันแล้วให้ CSS เลือก (`.on-dark` / `.on-light`) ส่วนวิดีโอเลือกไฟล์จาก `src/lib/theme.svelte.ts`

token ทั้งหมดอยู่ต้นไฟล์ `src/globals.css`

### การเคลื่อนไหว

หน้าเว็บต้องไม่นิ่ง: แต่ละการ์ดขยับตามสิ่งที่มันพูด (คะแนนนับขึ้น งานส่งต่อในทีม คำที่พูดขึ้นในช่องพิมพ์) ทั้งหมดอยู่ใน `src/lib/motion.svelte.ts` กับ `src/globals.css` ไม่มีไลบรารี

- **เวทีแอป** (`AppStage.svelte`) เล่นคลิปของแท็บ จบแล้วไปแท็บถัดไปเอง เส้นใต้แท็บคือความคืบหน้าของคลิป · กดแท็บเมื่อไหร่ก็หยุดเดินเองและวนแท็บนั้น
- **ของที่เข้าจอ** `enliven()` ซ่อนเฉพาะสิ่งที่อยู่ใต้จอแรก (`data-arrive`) แล้วปล่อยเข้าทีละใบ การ์ดแบบใหม่ให้เติม selector ใน `ARRIVE` / `BLOOM`
- สลับธีมกระจายเป็นวงกลมจากปุ่ม และเปลี่ยนหน้าแบบ cross-fade ด้วย View Transitions
- **กติกา**: ไม่มีสคริปต์หรือเปิด `prefers-reduced-motion` ต้องอ่านได้ครบ · ลูปเดินเฉพาะตอนอยู่บนจอ · ปุ่มหยุดข้างเวทีหยุดทุกลูปบนหน้า (`data-still`, WCAG 2.2.2)

สองชิ้นที่เป็น canvas: `src/lib/components/ui/HeroLight.svelte` (ลำแสงหลัง h1 บนหน้าแรก เฉพาะโทนมืด) และ `src/lib/components/Network.svelte` (หน้าแรกกับ `/features/`, สนามโหนดจากไอคอน provider ใน sprite + ประโยคที่ค่อยชัดจากเบลอตามการเลื่อน, section สูง 250vh ข้างในติดหนึบ) ทั้งคู่ปิดแอนิเมชันเมื่อ `prefers-reduced-motion`

### ของที่เปิด-ปิดได้

เมนูและกล่องทุกอันต้องไม่ค้าง: ไปหน้าอื่น กดที่อื่น กด Esc หรือ Tab ออกไปต้องปิดเอง และเปิดอันหนึ่งแล้วอันอื่นปิด · เมนูอยู่ใน `Header.svelte` ส่วน `<dialog>` ทุกตัวต้องมี `beforeNavigate` ปิดตัวเอง เพราะหัวเว็บและคอลัมน์ข้างของเอกสารอยู่ข้ามหน้า ไม่ถูกสร้างใหม่

## ภาพและวิดีโอ

ถ่ายใหม่ทั้งชุด 24 ธ.ค. 2026 ตาม UI v1.11.103 (ชุด 13 ต.ค. เป็น UI เก่าและมีแต่โทนมืด) แอปอยู่ในจอแรกของหน้าแรก ·
การ์ดเล็กใช้ภาพ crop เฉพาะแผงที่พิสูจน์ประโยคบนการ์ด ไม่ย่อทั้งหน้าต่าง · CTA ท้ายหน้าไม่มีภาพ

ทุกไฟล์ถ่ายจาก **โรงถ่าย** `D:\Aetox\Aetox\promo` — คอมโพเนนต์จริงของแอปกับข้อมูลในบท ถ่ายซ้ำได้ภาพเดิมทุกครั้ง
ไม่มีชื่อ path หรือคีย์จริงหลุด ชื่อไฟล์คือ `<ชื่อ>-<th|en>-<dark|light>` (`appShot()` ใน `src/lib/site.ts`) หน้าภาษาจีนใช้ชุด en:

| ไฟล์ | ที่วาง | ไฟล์ |
|---|---|---|
| `app-web/code/team/video-*.webp` | เวทีบนหน้าแรก แท็บละภาพ · `app-team` ใช้ซ้ำใน section ทีมของ `/features/` | 2400 × 1433 |
| `app-*.mp4` | คลิปของเวทีเดียวกัน ตั้งแต่พิมพ์สั่งจนเสร็จ · `.webp` ข้างบนคือจอที่เสร็จแล้ว ใช้ก่อนคลิปพร้อมและตอนไม่เล่น | 1920 × 1146 · ~1 MB |
| `mode-assist/code-*.mp4` + `.webp` | สองโหมดบน `/features/` (เล่นเฉพาะแท็บที่เลือก) | 1148 × 718 วิดีโอวน |
| `cut-*.mp4` + `.webp` | section "สร้างและตัดวิดีโอ" (`VideoCut.svelte`) | 1148 × 718 วิดีโอวน |
| `uc-*.webp` | การ์ดบน `/features/` | 748 × 542 |
| `hero-<th|en>.mp4` | ไม่ได้ใช้บนเว็บนี้แล้ว **ห้ามลบ** README สามภาษาของรีโปแอปลิงก์มาที่ไฟล์นี้ (UI เดือนต.ค.) | 2016 × 1198 |
| `uc-terminal-<th|en>.webp` | การ์ดเทอร์มินัล มีโทนเดียว เพราะสีเป็นของ Windows Terminal | 748 × 542 |

วิดีโอเข้ารหัส H.264 ~1.5 Mbit/s เล่นเองแบบปิดเสียง และหยุดอยู่ที่ poster เมื่อ `prefers-reduced-motion`
— `src/lib/components/ui/Frame.svelte` รับ `shot.light` และ `shot.video` · `src/lib/components/Modes.svelte` สลับวิดีโอตามแท็บ

**ถ่ายใหม่** (ต้องมี Chrome และ ffmpeg ที่มี `h264_nvenc`; สคริปต์ชี้ไปที่ตัวของ CapCut):

```bash
cd D:/Aetox/Aetox/promo
node tools/gen-bridge.mjs                   # ก่อนเสมอเมื่อแอปมี binding ใหม่ ไม่งั้น build ไม่ผ่าน
npx vite build && npx vite preview --port 5199   # หรือ preview "studio" ใน .claude/launch.json · build ~3 นาที
node landing/shoot-home.mjs                 # app-* ครบทุกแท็บ ภาษา และโทน (ใส่ชื่อเพื่อถ่ายบางส่วน: team th dark)
node landing/shoot-home-clips.mjs           # คลิปของเวที app-*.mp4 (ใส่ชื่อเพื่อถ่ายบางส่วนได้เหมือนกัน)
node landing/trim-home-clips.mjs            # ตัดช่วงพิมพ์ต้นคลิปและเร่งให้จบใน ~15 วิ → static/assets
# ที่เหลือถ่ายทีละโทน: SHOT_THEME=graphite หรือ graphite-light
SHOT_THEME=graphite-light SHOTS_OUT=D:/Aetox/aetox-landing/output/shots-graphite-light node landing/shoot-modes.mjs assist code
SHOT_THEME=graphite-light SHOTS_OUT=… node landing/shoot-cut.mjs
SHOT_THEME=graphite-light SHOTS_OUT=… node landing/shoot-cards.mjs S05 S09 …   # M1 = ห้องประชุม
sh landing/cli/shoot.sh 64 21 && node landing/cli/shoot-term.mjs 64 21   # การ์ดเทอร์มินัล (ต้องมี Go)
```

`app-*` ออกมาเป็น `.webp` พร้อมใช้ ส่วนที่เหลือเป็น `.png` ให้แปลงก่อนก๊อปเข้า `static/assets/` (ต้นฉบับ `.png` ไม่เก็บใน repo ถ่ายซ้ำได้)
บทของแต่ละช็อตอยู่ใน `promo/src/scenes/landing-*.ts` · ฉากห้องบริษัท 3D ถ่ายไม่ได้อีก ห้องถูกถอดจากแอป 9 ธ.ค. 2026

```bash
ffmpeg -i S05-th.png -c:v libwebp -quality 90 -compression_level 6 uc-slips-th-dark.webp
# doc-* ย่อเป็น 620px ด้วย: ถูกวาดบนจอไม่เกิน 300px แต่ PNG จาก PDF กว้าง 1653px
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

**ไม่มีภาพ** (แสดงตัวเลขของงานแทน): การ์ด n8n ทั้งสองที่ (ต้องมี n8n จริงถึงจะถ่ายได้) และการ์ดวิดีโอ YouTube บน `/work/`

## ข้อตกลง

- **ตัวเลขทุกตัวมาจากงานจริง** วิธีวัดอยู่ที่ [BENCHMARK.md](https://github.com/Mikedev115/Aetox/blob/main/BENCHMARK.md)
  และที่อยู่ของแต่ละตัวเลขอยู่ที่ [docs/PUBLISHED-NUMBERS.md](https://github.com/Mikedev115/Aetox/blob/main/docs/PUBLISHED-NUMBERS.md) ของรีโปแอป
- **เลขรุ่นไม่ต้องแก้ที่นี่** — build อ่านจาก Releases ล่าสุด · build ออฟไลน์ตั้ง `AETOX_VERSION=1.5.28`
- **นโยบายความเป็นส่วนตัวอยู่ที่รีโปแอป** (`https://mikedev115.github.io/Aetox-Harness/privacy.html`; the old `/Aetox/` path is a 404 since the repo rename) เพราะ URL นั้นจดไว้กับ Microsoft Store — ห้ามย้ายมาที่นี่
- ข้อความใน `src/lib/i18n` ใช้มาร์กอัปย่อได้: `**หนา**` `` `โค้ด` `` `[ข้อความ](url)` — เรนเดอร์โดย `src/lib/components/ui/Rich.svelte`
- ปล่อยรุ่นแอปแล้วอยากให้ป้ายเวอร์ชันอัปเดตทันที: `gh api repos/Mikedev115/aetox-landing/dispatches -f event_type=aetox-release`
