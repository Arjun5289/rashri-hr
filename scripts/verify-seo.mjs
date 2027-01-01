import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { pages, SITE_URL, seoForPath } from "../.seo-ssr/entry-server.js";

const titles = new Set();
for (const path of Object.keys(pages)) {
  const file = path === "/" ? "dist/index.html" : `dist${path}/index.html`;
  const html = await readFile(file, "utf8");
  const meta = seoForPath(path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title?.includes("Rashri HR"), `Missing branded title: ${path}`);
  assert.ok(!titles.has(title), `Duplicate title: ${path}`);
  titles.add(title);
  assert.ok(html.includes(`rel="canonical" href="${meta.canonical}"`), `Missing canonical: ${path}`);
  assert.ok(html.includes('name="description"'), `Missing description: ${path}`);
  assert.ok(html.includes('property="og:image"'), `Missing social image: ${path}`);
  assert.ok(html.includes("<h1"), `No prerendered page content: ${path}`);
  assert.ok(html.includes('href="/favicon-96.png"'), `Missing Rashri favicon: ${path}`);
  assert.ok(!html.includes("/vite.svg"), `Old favicon reference: ${path}`);
  console.log(path, "SEO tags, canonical URL, favicon and server-rendered content verified");
}
const home = await readFile("dist/index.html", "utf8");
const data = JSON.parse(home.match(/<script id="rashri-structured-data" type="application\/ld\+json">(.*?)<\/script>/s)[1]);
assert.ok(data["@graph"].some(x => x["@type"] === "WebSite" && x.name === "Rashri HR"));
assert.ok(data["@graph"].some(x => x["@type"] === "Organization" && x.logo.url === SITE_URL + "/rashri-mark.png"));
const sitemap = await readFile("dist/sitemap.xml", "utf8");
for (const path of Object.keys(pages)) assert.ok(sitemap.includes(`<loc>${SITE_URL + path}</loc>`));
assert.ok((await readFile("dist/robots.txt","utf8")).includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
console.log("Verified all eight URLs in sitemap and home WebSite/Organization data.");
