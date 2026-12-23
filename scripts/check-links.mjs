#!/usr/bin/env node
/**
 * Link check: every href on the site, requested for real.
 *
 *   npm run check-links                  # against http://localhost:3000 (npm run build && npm start first)
 *   npm run check-links -- http://localhost:3123
 *   npm run check-links -- https://marcjuvanteny.vercel.app
 *
 * Collects the hrefs of the rendered page plus every link in src/lib/content.ts (popup links
 * are only in the HTML once a popup opens), requests each one and exits 1 on any 4xx/5xx,
 * network error, Vercel login wall or missing #anchor. LinkedIn blocks bots: 999/403 from
 * linkedin.com is only a warning. 429 (rate limited, e.g. GitHub after many runs) is retried,
 * then reported as a warning: it says nothing about the link itself.
 */
import { readFile } from "node:fs/promises";

const BASE = (process.argv[2] || process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";
const TIMEOUT_MS = 20000;

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

let html;
try {
  const res = await fetch(BASE + "/", { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  html = await res.text();
} catch (e) {
  console.error(`✗ Cannot load ${BASE}/ (${e.message}). Start the site first: npm run build && npm start`);
  process.exit(1);
}

// 1. hrefs in the rendered page
const pageHrefs = [...html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map((m) => decode(m[1]));

// 2. links in the content file (popup buttons, Arkham projects, contact data)
const content = await readFile(new URL("../src/lib/content.ts", import.meta.url), "utf8");
const contentHrefs = [...content.matchAll(/\b(?:href|url|cv|linkedin|github|whatsapp)\s*:\s*"([^"]+)"/g)].map((m) => m[1]);

// 3. the SEO files
const extra = ["/robots.txt", "/sitemap.xml"];

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const all = [...new Set([...pageHrefs, ...contentHrefs, ...extra])];

const results = [];
const toCheck = [];
for (const href of all) {
  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    const ok = href.startsWith("mailto:") ? /^mailto:[^@\s]+@[^@\s]+\.[a-z]+/i.test(href) : /^tel:\+\d{8,15}$/.test(href);
    results.push({ status: ok ? "OK" : "FAIL", code: ok ? "scheme" : "malformed", href });
  } else if (href.startsWith("#")) {
    const ok = ids.has(href.slice(1));
    results.push({ status: ok ? "OK" : "FAIL", code: ok ? "anchor" : "no such id", href });
  } else {
    toCheck.push(href);
  }
}

async function check(href) {
  const url = href.startsWith("/") ? BASE + href : href;
  const linkedin = /(^|\.)linkedin\.com$/.test(new URL(url).hostname);
  const get = (method) =>
    fetch(url, { method, redirect: "follow", headers: { "user-agent": UA }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  try {
    let res = await get("HEAD");
    if (res.status === 405 || res.status === 403 || res.status === 404 || res.status >= 500) res = await get("GET"); // some hosts reject HEAD
    for (let i = 0; res.status === 429 && i < 2; i++) {
      const wait = Math.min(10, Number(res.headers.get("retry-after")) || 3 * (i + 1));
      await new Promise((r) => setTimeout(r, wait * 1000));
      res = await get("GET");
    }
    const code = res.status;
    const final = res.url;
    if (/vercel\.com\/(login|sso)|_vercel_sso|vercel\.app\/.*sso-api/.test(final))
      return { status: "FAIL", code: `${code} Vercel login`, href, final };
    if (linkedin && (code === 999 || code === 403)) return { status: "WARN", code: `${code} LinkedIn blocks bots`, href };
    if (code === 429) return { status: "WARN", code: "429 rate limited, try again later", href };
    if (code >= 400) return { status: "FAIL", code, href, final };
    return { status: "OK", code, href, final: final !== url ? final : undefined };
  } catch (e) {
    return { status: "FAIL", code: e.name === "TimeoutError" ? "timeout" : e.cause?.code || e.message, href };
  }
}

// a few at a time, to be polite
const queue = [...toCheck];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) results.push(await check(queue.shift()));
  }),
);

const order = { FAIL: 0, WARN: 1, OK: 2 };
results.sort((a, b) => order[a.status] - order[b.status] || a.href.localeCompare(b.href));
console.log(`Link check · ${BASE} · ${results.length} links\n`);
for (const r of results) {
  const mark = r.status === "OK" ? "✓" : r.status === "WARN" ? "!" : "✗";
  console.log(`${mark} ${r.status.padEnd(4)} ${String(r.code).padEnd(8)} ${r.href}${r.final ? `  → ${r.final}` : ""}`);
}
const n = (s) => results.filter((r) => r.status === s).length;
console.log(`\n${n("OK")} ok · ${n("WARN")} warnings · ${n("FAIL")} failures`);
process.exit(n("FAIL") ? 1 : 0);
