// The landing's backend for svelte-isr: every route answers JSON props and the
// page name in X-Svelte-Page (see svelte-isr docs, "หลังบ้านพูดแค่นี้"). The
// props are the values src/routes/+layout.server.ts and the +page.server.ts files
// used to load at build time, now read from data.json (isr/build-data.mjs).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const { version, routes, heads, languages } = JSON.parse(fs.readFileSync(path.join(here, "data.json"), "utf8"));
const llms = fs.readFileSync(path.join(here, "llms.txt"));
const port = Number(process.env.PORT ?? 8080);

const PAGE = {
  home: "Home",
  features: "Features",
  pricing: "Pricing",
  safety: "Safety",
  work: "Work",
  faq: "Faq",
  supporters: "Supporters",
  download: "Download",
  privacy: "Privacy",
};

// <html lang> of the page, as LANG_TAG in src/lib/i18n/index.ts
const LANG_TAG = { en: "en", th: "th", zh: "zh-Hans" };

function reply(res, status, name, props) {
  const body = JSON.stringify(props);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "x-svelte-page": name,
    "content-language": LANG_TAG[props.lang],
    // Static content that changes only with a deploy: keep the page until the
    // next deploy (process start) instead of re-rendering every 60 seconds.
    "x-isr-revalidate": "never",
  });
  res.end(body);
}

function notFound(res) {
  reply(res, 404, "NotFound", { lang: "en", t: languages.en.t, version, status: 404 });
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://backend");
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      return notFound(res);
    }
    if (pathname === "/llms.txt") {
      res.writeHead(200, { "content-type": "text/plain; charset=utf-8", "content-length": llms.length });
      res.end(llms);
      return;
    }
    const route = routes[pathname];
    if (!route) return notFound(res);
    const { lang, page, slug } = route;
    const props = { lang, page, slug: slug ?? null, t: languages[lang].t, version, head: heads[`${lang}|${page}|${slug ?? ""}`] ?? null };
    if (page === "docs") {
      return slug ? reply(res, 200, "Doc", { ...props, doc: languages[lang].docs[slug] }) : reply(res, 200, "Docs", props);
    }
    if (page === "privacy") return reply(res, 200, "Privacy", { ...props, p: languages[lang].policy });
    return reply(res, 200, PAGE[page], props);
  })
  .listen(port, "127.0.0.1", () => console.log(`aetox-landing backend on http://127.0.0.1:${port}`));
