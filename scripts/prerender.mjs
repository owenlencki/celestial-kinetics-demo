import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const serverEntry = path.join(root, "dist-ssr", "entry-server.js");
const { renderRoute } = await import(pathToFileURL(serverEntry).href);

function normalizeBase(value) {
  if (!value || value === "/") return "/";
  return `/${value.replace(/^\/+|\/+$/g, "")}/`;
}

const siteBase = normalizeBase(process.env.SITE_BASE || "/");
const siteUrl = (process.env.VITE_SITE_URL || "http://localhost:4175").replace(/\/+$/, "");
const absoluteUrl = (pathname = "/") => `${siteUrl}/${pathname.replace(/^\/+/, "")}`;

const routes = [
  ["/", "home"],
  ["/training/", "training"],
  ["/training/discovery-flight/", "discovery"],
  ["/training/private-pilot/", "private"],
  ["/training/instrument-rating/", "instrument"],
  ["/training/commercial-pilot/", "commercial"],
  ["/training/instructor-training/", "instructor"],
  ["/training/tailwheel-training/", "tailwheel"],
  ["/training/advanced-training/", "advanced"],
  ["/our-aircraft/", "aircraft"],
  ["/about/", "about"],
  ["/mosaic/", "mosaic"],
  ["/speakers/", "events"],
  ["/pilotforaday/", "pilotForADay"],
  ["/contact/", "contact"],
  ["/start-training/", "start"],
];

const template = await readFile(path.join(dist, "index.html"), "utf8");

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function buildHead(pathname, rendered) {
  const { title, description } = rendered.seo;
  const canonical = absoluteUrl(pathname);
  const schemas = rendered.schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`).join("\n    ");
  return `<title>${escapeAttribute(title)}</title>
    <meta name="description" content="${escapeAttribute(description)}" />
    <meta name="robots" content="noindex, nofollow, noarchive" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Celestial Kinetics Flight Academy" />
    <meta property="og:title" content="${escapeAttribute(title)}" />
    <meta property="og:description" content="${escapeAttribute(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${absoluteUrl("/images/home-hero-1280.webp")}" />
    <meta name="twitter:card" content="summary_large_image" />
    ${schemas}`;
}

for (const [pathname, key] of routes) {
  const rendered = renderRoute(pathname);
  const output = pathname === "/" ? path.join(dist, "index.html") : path.join(dist, pathname.slice(1), "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  const html = template
    .replace(/<meta id="prerender-head" name="application-name" content="Celestial Kinetics Flight Academy"\s*\/?>/, buildHead(pathname, rendered))
    .replace('<div id="root"></div>', `<div id="root" data-route="${key}">${rendered.appHtml}</div>`);
  await writeFile(output, html, "utf8");
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(([pathname]) => `  <url><loc>${absoluteUrl(pathname)}</loc><lastmod>2026-08-13</lastmod></url>`).join("\n")}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: ${siteBase}\n\n# Concept preview; route-level noindex metadata is authoritative.\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`;
await Promise.all([writeFile(path.join(dist, "sitemap.xml"), sitemap), writeFile(path.join(dist, "robots.txt"), robots)]);
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes for ${siteUrl}/.`);
