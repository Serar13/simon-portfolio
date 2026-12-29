#!/usr/bin/env node
// Prerender every route of the built site into static HTML, so crawlers that
// don't run JavaScript (ChatGPT/GPTBot, Perplexity, Claude, LinkedIn and
// WhatsApp previews, Bing) see the real content, title and description.
// Also writes sitemap.xml, robots.txt and llms.txt from the rendered pages.
//
// Usage (after `vite build`): node tools/prerender.mjs
// Needs Google Chrome. No npm packages: Node's WebSocket + DevTools Protocol.

import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, extname, resolve } from "node:path";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const DIST = join(ROOT, "dist");
const CHROME =
  process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Canonical origin comes from src/data/site.js (single source of truth).
const SITE_URL = readFileSync(join(ROOT, "src/data/site.js"), "utf8").match(
  /url:\s*"([^"]+)"/
)[1].replace(/\/+$/, "");

// Every page in every language (English unprefixed, others under /<code>).
const { LOCALES, PAGE_PATHS, PREFIXED_CODES, localizePath, splitLocale } = await import(
  join(ROOT, "src/i18n/config.js")
);
const STATIC_ROUTES = LOCALES.flatMap((l) => PAGE_PATHS.map((p) => localizePath(p, l.code)));
const PROJECT_ROUTE = new RegExp(`^(/(${PREFIXED_CODES.join("|")}))?/projects/[a-z0-9-]+$`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!existsSync(join(DIST, "index.html"))) {
  console.error("dist/index.html missing — run `vite build` first.");
  process.exit(1);
}
const template = readFileSync(join(DIST, "index.html"), "utf8");

// ---- Tiny static server with SPA fallback (always serves the pristine shell)
const TYPES = {
  ".js": "text/javascript", ".css": "text/css", ".html": "text/html",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".wasm": "application/wasm",
  ".txt": "text/plain", ".xml": "application/xml",
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = join(DIST, path);
  if (path !== "/" && file.startsWith(DIST) && existsSync(file) && statSync(file).isFile()) {
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  } else {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(template);
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

// ---- Chrome over the DevTools Protocol
const PORT = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), "prerender-"));
const chrome = spawn(
  CHROME,
  ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
   "--no-first-run", "--no-default-browser-check", "about:blank"],
  { stdio: "ignore" }
);

async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("Chrome did not start");
}

const ws = new WebSocket(await connect());
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
  } else if (m.method) listeners.forEach((l) => l(m));
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, { resolve, reject });
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const once = (method) =>
  new Promise((r) => {
    const l = (m) => {
      if (m.method === method) {
        listeners.splice(listeners.indexOf(l), 1);
        r(m);
      }
    };
    listeners.push(l);
  });
const evaluate = async (expression) => {
  const res = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
  return res.result.value;
};

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
// Reduced motion: no cinematic intro, scroll-reveal content already visible.
await send("Emulation.setEmulatedMedia", {
  features: [
    { name: "prefers-reduced-motion", value: "reduce" },
    { name: "prefers-color-scheme", value: "dark" },
  ],
});
await send("Page.addScriptToEvaluateOnNewDocument", {
  // No intro, and no browser-language redirect while rendering.
  source: "try { sessionStorage.setItem('introSeen', '1'); localStorage.setItem('lang', 'en'); } catch (e) {}",
});

async function render(route) {
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url: ORIGIN + route });
  await Promise.race([loaded, sleep(20000)]);
  // Wait until React has rendered the route (lazy chunks included).
  for (let i = 0; i < 60; i++) {
    const ready = await evaluate(
      `(() => { const m = document.querySelector('main'); return !!m && (m.innerText.trim().length > 200 || !!document.querySelector('.nf-page')) && !document.querySelector('.page-fallback'); })()`
    );
    if (ready) break;
    await sleep(250);
  }
  await sleep(600);
  return evaluate(`(() => {
    const d = document.documentElement.cloneNode(true);
    d.removeAttribute('data-theme');          // set again at runtime by the inline script
    d.removeAttribute('style');
    const body = d.querySelector('body');
    body.removeAttribute('class');            // e.g. intro-active
    body.removeAttribute('style');
    const tc = d.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', '#111113');
    d.querySelector('#root').setAttribute('data-prerendered', '');
    const pick = (s, a) => { const el = document.querySelector(s); return el ? el.getAttribute(a) : ''; };
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent);
    return {
      html: '<!doctype html>\\n' + d.outerHTML,
      title: document.title,
      description: pick('meta[name="description"]', 'content'),
      canonical: pick('link[rel="canonical"]', 'href'),
      projectLinks: [...new Set([...document.querySelectorAll('a[href*="/projects/"]')].map(a => a.getAttribute('href')))],
      jsonld: ld,
    };
  })()`);
}

const outFile = (route) =>
  route === "/" ? join(DIST, "index.html") : join(DIST, `${route.replace(/^\//, "")}.html`);

const pages = [];
try {
  const queue = [...STATIC_ROUTES];
  const seen = new Set();
  while (queue.length) {
    const route = queue.shift();
    if (seen.has(route)) continue;
    seen.add(route);
    const page = await render(route);
    page.route = route;
    pages.push(page);
    // Discover case-study pages from the rendered project links.
    page.projectLinks
      .filter((href) => PROJECT_ROUTE.test(href))
      .forEach((href) => !seen.has(href) && queue.push(href));
    console.log(`rendered ${route.padEnd(28)} ${page.title}`);
  }

  // Vite injects lazy-chunk <link>s with absolute URLs, which would point the
  // deployed pages at this temporary local server. Make them root-relative.
  const portable = (html) => html.split(`${ORIGIN}/`).join("/");

  for (const page of pages) {
    const file = outFile(page.route);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, portable(page.html));
  }

  // ---- 404.html (Firebase serves it, with a 404 status, for any unknown URL)
  const missing = await render("/__not-found__");
  writeFileSync(join(DIST, "404.html"), portable(missing.html));
  console.log(`rendered 404.html                    ${missing.title}`);

  // ---- sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const urlFor = (route) => (route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`);
  const priority = (r) => {
    const { path } = splitLocale(r);
    return path === "/" ? "1.0" : path.startsWith("/projects/") ? "0.8" : "0.9";
  };
  const rendered = new Set(pages.map((p) => p.route));
  // Each URL lists all its language versions (hreflang), as Google recommends.
  const alternates = (route) => {
    const { path } = splitLocale(route);
    const links = LOCALES.map((l) => [l.code, localizePath(path, l.code)])
      .filter(([, r]) => rendered.has(r))
      .map(([code, r]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${urlFor(r)}"/>`);
    links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(path)}"/>`);
    return links.join("\n");
  };
  writeFileSync(
    join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
      pages
        .map(
          (p) =>
            `  <url>\n    <loc>${urlFor(p.route)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(p.route)}</priority>\n${alternates(p.route)}\n  </url>`
        )
        .join("\n") +
      `\n</urlset>\n`
  );

  // ---- robots.txt (everyone welcome, AI crawlers named explicitly)
  const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];
  writeFileSync(
    join(DIST, "robots.txt"),
    `User-agent: *\nAllow: /\n\n` +
      aiBots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n") +
      `\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );

  // ---- llms.txt (a plain summary for AI assistants, from the rendered pages)
  const home = pages.find((p) => p.route === "/");
  const person = (() => {
    for (const block of home.jsonld) {
      try {
        const g = JSON.parse(block)["@graph"] || [];
        const p = g.find((n) => n["@type"] === "Person");
        if (p) return p;
      } catch {}
    }
    return {};
  })();
  const projectPages = pages.filter((p) => p.route.startsWith("/projects/"));
  const liveFor = (p) => {
    for (const block of p.jsonld) {
      try {
        const g = JSON.parse(block)["@graph"] || [];
        const n = g.find((x) => x["@type"] === "CreativeWork");
        if (n && n.sameAs) return [].concat(n.sameAs).join(" · ");
      } catch {}
    }
    return "";
  };
  const cleanTitle = (t) => t.split(" · ")[0];
  writeFileSync(
    join(DIST, "llms.txt"),
    `# ${person.name || "Rareș Simon"} (SIMON.)\n\n` +
      `> ${home.description}\n\n` +
      `${person.name} is a ${person.jobTitle} based in Târgu Mureș, Romania. ` +
      `He builds mobile apps (Flutter, iOS/Swift, React Native), websites, admin panels and AI agents (LLM assistants on WhatsApp and the web), ` +
      `and is open to freelance projects and full-time roles.\n\n` +
      `## Profiles\n\n` +
      `- Portfolio: ${SITE_URL}/\n` +
      (person.sameAs || []).map((u) => `- ${u.includes("linkedin") ? "LinkedIn" : u.includes("github") ? "GitHub" : u}: ${u}`).join("\n") +
      `\n- Contact: ${SITE_URL}/contact\n- Resume: ${SITE_URL}/resume\n\n` +
      `The site is available in ${LOCALES.map((l) => l.name).join(", ")} ` +
      `(${LOCALES.filter((l) => l.code !== "en").map((l) => `${SITE_URL}/${l.code}`).join(", ")}).\n\n` +
      `## Projects\n\n` +
      projectPages
        .map((p) => {
          const live = liveFor(p);
          return `- [${cleanTitle(p.title)}](${urlFor(p.route)}): ${p.description}${live ? ` Live: ${live}` : ""}`;
        })
        .join("\n") +
      `\n`
  );

  console.log(`\nwrote ${pages.length} pages + sitemap.xml, robots.txt, llms.txt`);
} finally {
  ws.close();
  chrome.kill();
  server.close();
  setTimeout(() => rmSync(profile, { recursive: true, force: true }), 500);
}
