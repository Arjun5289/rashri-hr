import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderPage, pages, seoForPath, SITE_URL, SITE_NAME, SHARE_IMAGE, organizationData } from "../.seo-ssr/entry-server.js";

const out = "dist";
const template = await readFile(join(out, "index.html"), "utf8");
const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const e = escapeHtml;

function head(path) {
  const meta = seoForPath(path);
  return [
    `<title>${e(meta.title)}</title>`,
    `<meta name="description" content="${e(meta.description)}" />`,
    '<meta name="robots" content="index, follow" />',
    `<link rel="canonical" href="${e(meta.canonical)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${e(SITE_NAME)}" />`,
    `<meta property="og:title" content="${e(meta.title)}" />`,
    `<meta property="og:description" content="${e(meta.description)}" />`,
    `<meta property="og:url" content="${e(meta.canonical)}" />`,
    `<meta property="og:image" content="${e(SHARE_IMAGE)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Rashri HR Consultancy and Services" />',
    '<meta property="og:locale" content="en_IN" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${e(meta.title)}" />`,
    `<meta name="twitter:description" content="${e(meta.description)}" />`,
    `<meta name="twitter:image" content="${e(SHARE_IMAGE)}" />`,
    ...(path === "/" ? [`<script id="rashri-structured-data" type="application/ld+json">${JSON.stringify(organizationData).replaceAll("<", "\\u003c")}</script>`] : []),
  ].map(x => "  " + x).join("\n");
}

for (const path of Object.keys(pages)) {
  const html = template
    .replace(/<!-- seo-head:start -->[\s\S]*?<!-- seo-head:end -->/, head(path))
    .replace('<div id="root"></div>', `<div id="root">${renderPage(path)}</div>`);
  const directory = path === "/" ? out : join(out, path.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), html);
  console.log(`SEO prerender: ${path}`);
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.keys(pages).map(path => `  <url><loc>${e(SITE_URL + path)}</loc></url>`),
  '</urlset>', '',
].join("\n");
await writeFile(join(out, "sitemap.xml"), sitemap);
await writeFile(join(out, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${SITE_URL}/sitemap.xml\n`);
