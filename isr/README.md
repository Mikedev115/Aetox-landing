# isr/ — aetox-landing บน svelte-isr (ทดลอง)

หน้าเว็บจริงของ aetox-landing รันด้วย `svelte-isr` โดยใช้คอมโพเนนต์ชุดเดิมใน `../src/lib`
ทั้งหมด ต่างกันแค่ชั้นเรนเดอร์และหลังบ้าน:

| ไฟล์ | ทำอะไร |
|---|---|
| `web/pages/*.svelte` | หน้าละไฟล์ — svelte-isr เรียกตาม `X-Svelte-Page` (Home, Features, …, Doc, NotFound) |
| `web/Shell.svelte` | แทน `src/routes/+layout.svelte` (Header · Footer · dialogs · `<svelte:head>`) |
| `web/app.html` | `src/app.html` แปลง `%sveltekit.head%` → `<!--head-->`, body → `<!--body-->`, `<html lang>` มาจาก `Content-Language` ที่หลังบ้านตอบ |
| `web/Alive.svelte` | สิ่งที่ layout ทำในเบราว์เซอร์: ธีม, ระบบของผู้ใช้ (Windows/macOS/Linux), การเคลื่อนไหวตอนเลื่อน |
| `shims/app-navigation.js` | `$app/navigation` ของ SvelteKit ที่คอมโพเนนต์เดิม import (beforeNavigate, goto) — svelte-isr ไม่มี router |
| `shims/app-state.js` | `$app/state` ของ SvelteKit — `Shell` ใส่ `page.data` ให้ก่อนเรนเดอร์ (GetButton ใช้) |
| `shims/islands.js` | เติม `?island` ให้ Header, DocsSearch, CopyPage, ProviderDialog, Lightbox โดยไม่ต้องแก้ `src/lib` |
| `backend/server.mjs` | หลังบ้าน: ตอบ JSON props + `X-Svelte-Page` + `X-Isr-Revalidate: never` + `Content-Language` จาก `data.json`; `/llms.txt`; 404 → `NotFound` |
| `build-data.mjs` | สร้าง `backend/data.json` (90 route, head, dict 3 ภาษา, docs, policy, version) จากโมดูลของ SvelteKit เดิม |
| `vite.config.js` | `svelteIsr({ backend, cache: ['/', '/{*rest}'], template, vite: { alias } })` |

`dist/`, `backend/data.json`, `backend/llms.txt` เป็นไฟล์ที่ build ออก ไม่เก็บใน git

## รัน

```sh
cd isr
AETOX_VERSION=1.11.108 npm run data     # backend/data.json (ปัก version ไม่ให้ยิง GitHub API)
npm run build                           # svelte-isr build → dist/ (client + server)
node backend/server.mjs                 # http://127.0.0.1:8080 (เปลี่ยนพอร์ตด้วย PORT)
npm start                               # svelte-isr start → http://127.0.0.1:3000
```

`ADDRESS`, `BACKEND`, `SVELTE_ISR_TOKEN` ของ svelte-isr ใช้ได้ตามปกติ (docs/6-deploy.md)

`data` กับ `build` รัน `svelte-kit sync` ให้ก่อน เพราะ `npm install` ลบ `node_modules/$app/tsconfig` ที่ tsconfig ของเว็บใช้

ใช้ svelte-isr 0.2.1 ขึ้นไป อัปเดตแล้วต้อง build ใหม่ เพราะ `dist/` กับโปรแกรมเซิร์ฟเวอร์ต้องเป็นรุ่นเดียวกัน

## หน้าเอกสารใช้ islands

`Doc` กับ `Docs` มี `export const islands = true` เบราว์เซอร์จึงโหลดโค้ดเฉพาะส่วนที่กดได้ เนื้อหาเป็น HTML ล้วน
ถ้าเพิ่มส่วนที่กดได้ในหน้าเอกสาร ต้องเพิ่มชื่อใน `shims/islands.js` ด้วย ไม่อย่างนั้นจะกดไม่ได้
และถ้าเพิ่มข้อความที่ผ่าน `forOs()` ในแท็กแบบใหม่ ต้องเพิ่มใน `TEXTS` ของ `Alive.svelte`

## สิ่งที่ยังต่างจากตัว SvelteKit

- ไม่มี client-side router/view transition ข้ามหน้า (ลิงก์เป็นการโหลดหน้าใหม่เต็ม ๆ ตามดีไซน์ของ svelte-isr)
