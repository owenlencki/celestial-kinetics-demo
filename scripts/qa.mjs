import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const routePaths = ["/", "/training/", "/training/discovery-flight/", "/training/private-pilot/", "/training/instrument-rating/", "/training/commercial-pilot/", "/training/instructor-training/", "/training/tailwheel-training/", "/training/advanced-training/", "/our-aircraft/", "/about/", "/mosaic/", "/speakers/", "/pilotforaday/", "/contact/", "/start-training/"];
const failures = [];

function normalizeBase(value) {
  if (!value || value === "/") return "/";
  return `/${value.replace(/^\/+|\/+$/g, "")}/`;
}

const siteBase = normalizeBase(process.env.SITE_BASE || "/");
const siteUrl = (process.env.VITE_SITE_URL || "http://localhost:4175").replace(/\/+$/, "");
const isPages = siteBase !== "/";
const absoluteUrl = (pathname = "/") => `${siteUrl}/${pathname.replace(/^\/+/, "")}`;

if (isPages && (siteBase !== "/celestial-kinetics-demo/" || siteUrl !== "https://owenlencki.github.io/celestial-kinetics-demo")) {
  failures.push("Pages mode must use the exact repository base and public site URL.");
}

function routeFile(pathname) {
  return pathname === "/" ? path.join(dist, "index.html") : path.join(dist, pathname.slice(1), "index.html");
}

function internalValues(html) {
  const values = [];
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) values.push(match[1]);
  for (const match of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    for (const candidate of match[1].split(",")) values.push(candidate.trim().split(/\s+/, 1)[0]);
  }
  return values.filter((value) => value.startsWith("/"));
}

function localTarget(value) {
  const clean = value.split(/[?#]/, 1)[0];
  if (!clean.startsWith(siteBase)) return null;
  const relative = clean.slice(siteBase.length);
  if (!relative) return path.join(dist, "index.html");
  return clean.endsWith("/") ? path.join(dist, relative, "index.html") : path.join(dist, relative);
}

for (const pathname of routePaths) {
  const label = pathname;
  try {
    const html = await readFile(routeFile(pathname), "utf8");
    const canonical = absoluteUrl(pathname);
    const checks = [
      [html.includes("<title>"), "title"],
      [html.includes('name="description"'), "description"],
      [html.includes('name="robots" content="noindex'), "noindex"],
      [html.includes('application/ld+json'), "schema"],
      [html.includes("Celestial Kinetics"), "brand copy"],
      [html.includes("715-572-9713"), "phone"],
      [html.includes("Start Training"), "conversion action"],
      [html.includes("<h1"), "H1"],
      [html.includes(`rel="canonical" href="${canonical}"`), "canonical"],
      [html.includes(`property="og:url" content="${canonical}"`), "Open Graph URL"],
      [html.includes(`property="og:image" content="${absoluteUrl("/images/home-hero-1280.webp")}"`), "Open Graph image"],
      [html.includes(`\"@id\":\"${absoluteUrl("/#academy")}\"`), "schema academy ID"],
      [html.includes(`\"url\":\"${absoluteUrl("/")}\"`), "schema site URL"],
      [html.includes(`\"image\":\"${absoluteUrl("/images/home-hero-1280.webp")}\"`), "schema image"],
    ];
    checks.filter(([pass]) => !pass).forEach(([, check]) => failures.push(`${label}: missing or incorrect ${check}`));
    if ((html.match(/<h1/g) ?? []).length !== 1) failures.push(`${label}: expected exactly one H1`);
    if (html.includes('href="#"')) failures.push(`${label}: dead hash link`);
    if (isPages && html.includes("http://localhost")) failures.push(`${label}: localhost leaked into Pages output`);

    for (const value of internalValues(html)) {
      if (!value.startsWith(siteBase)) {
        failures.push(`${label}: unprefixed root-relative URL ${value}`);
        continue;
      }
      const target = localTarget(value);
      if (!target) continue;
      try { await access(target); } catch { failures.push(`${label}: built target missing for ${value}`); }
    }
  } catch (error) {
    failures.push(`${label}: ${error.message}`);
  }
}

for (const asset of ["home-hero-1280.avif", "logo-240.webp", "fleet-172-n20079-960.avif", "kent-sykes-480.webp"]) {
  try { await access(path.join(dist, "images", asset)); } catch { failures.push(`missing asset ${asset}`); }
}

try {
  const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
  for (const pathname of routePaths) {
    if (!sitemap.includes(`<loc>${absoluteUrl(pathname)}</loc>`)) failures.push(`sitemap: missing ${absoluteUrl(pathname)}`);
  }
  if (isPages && sitemap.includes("http://localhost")) failures.push("sitemap: localhost leaked into Pages output");
} catch (error) {
  failures.push(`sitemap: ${error.message}`);
}

try {
  const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
  if (!robots.includes(`Allow: ${siteBase}`)) failures.push("robots: incorrect allow path");
  if (!robots.includes(`Sitemap: ${absoluteUrl("/sitemap.xml")}`)) failures.push("robots: incorrect sitemap URL");
} catch (error) {
  failures.push(`robots: ${error.message}`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`QA passed: ${routePaths.length} prerendered routes in ${isPages ? "GitHub Pages" : "localhost"} mode, with valid metadata, schema, assets, and internal links.`);
