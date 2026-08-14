import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "assets", "source-originals");
const output = path.join(root, "public", "images");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const specs = [
  ["celestial-kinetics-logo.png", "logo", [240, 420]],
  ["home-hero-two-aircraft.jpg", "home-hero", [720, 1280, 1920]],
  ["home-training.jpg", "home-training", [640, 960, 1280]],
  ["home-base-aerial.jpg", "home-base", [720, 1280, 1920]],
  ["home-ski-plane.jpg", "ski-plane", [640, 960, 1280]],
  ["home-mosaic-aerial.jpg", "mosaic-aerial", [640, 960, 1280]],
  ["hangar-2025.jpg", "hangar", [640, 960, 1280]],
  ["about-header.jpg", "about-header", [640, 960, 1280]],
  ["contact-hero.png", "contact-hero", [720, 1280, 1920]],
  ["fleet-cessna-172m-n20079.png", "fleet-172-n20079", [640, 960, 1280]],
  ["fleet-cessna-150f-n7928f.jpg", "fleet-150-n7928f", [640, 960, 1280]],
  ["fleet-piper-pa12-n78702.jpg", "fleet-pa12", [640, 960, 1280]],
  ["fleet-cessna-172m-n20693.jpg", "fleet-172-n20693", [640, 960, 1280]],
  ["fleet-cessna-cardinal-177-n3292t.jpg", "fleet-cardinal", [640, 960, 1280]],
  ["fleet-cessna-150g-n8531j.png", "fleet-150-n8531j", [640, 960, 1280]],
  ["fleet-gleim-batd.png", "fleet-simulator", [640, 960, 1280]],
  ["instructor-kent-sykes.png", "kent-sykes", [480, 720]],
  ["instructor-noah-lencki.jpg", "noah-lencki", [480, 720]],
  ["instructor-zach-rohrbeck.png", "zach-rohrbeck", [480, 720]],
  ["instructor-leah-kirsteatter.jpeg", "leah-kirsteatter", [480, 720]],
  ["instructor-riley-voltolina.png", "riley-voltolina", [480, 720]],
  ["speaker-todd-kirsteatter.png", "speaker-todd", [480, 720]],
  ["speaker-noah-lencki.jpg", "speaker-noah", [480, 720]],
];

for (const [sourceName, stem, widths] of specs) {
  const sourcePath = path.join(source, sourceName);
  for (const width of widths) {
    const instance = sharp(sourcePath).rotate().resize({ width, withoutEnlargement: true });
    await Promise.all([
      instance.clone().avif({ quality: 68, effort: 5 }).toFile(path.join(output, `${stem}-${width}.avif`)),
      instance.clone().webp({ quality: 80, effort: 5 }).toFile(path.join(output, `${stem}-${width}.webp`)),
    ]);
  }
}

for (let index = 1; index <= 25; index += 1) {
  const padded = String(index).padStart(2, "0");
  const candidates = [`gallery-${padded}.jpg`, `gallery-${padded}.png`];
  const files = await readdir(source);
  const sourceName = candidates.find((candidate) => files.includes(candidate));
  if (!sourceName) continue;
  const sourcePath = path.join(source, sourceName);
  await Promise.all([
    sharp(sourcePath).rotate().resize({ width: 900, withoutEnlargement: true }).avif({ quality: 65, effort: 5 }).toFile(path.join(output, `gallery-${padded}.avif`)),
    sharp(sourcePath).rotate().resize({ width: 900, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(output, `gallery-${padded}.webp`)),
  ]);
}

const passthrough = [
  "partner-sportys-training-affiliate.jpg",
  "partner-maverick.png",
  "partner-sportys-dealer.png",
  "partner-waupaca-chamber.webp",
  "partner-inspire-wisconsin.png",
  "faa-mark.gif",
];
await Promise.all(passthrough.map((name) => cp(path.join(source, name), path.join(output, name))));

console.log(`Optimized ${specs.length} source images plus gallery and partner assets.`);
