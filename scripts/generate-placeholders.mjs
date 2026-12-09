// Dev helper: creates neutral PLACEHOLDER images for every image path referenced in
// src/data/products.ts and src/data/categories.ts. Never overwrites an existing file.
// Usage: node scripts/generate-placeholders.mjs && npm run optimize-images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pub = path.join(root, "public");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const source = read("src/data/products.ts") + read("src/data/categories.ts");

const found = new Set(
  [...source.matchAll(/"(\/images\/[a-z0-9\-/]+\.webp)"/g)].map((m) => m[1]),
);
found.add("/images/site/hero.webp");
found.add("/images/site/og-default.webp");
for (let i = 1; i <= 4; i++) found.add(`/images/site/about-${i}.webp`);
found.add("/images/site/sialkot.webp");

const tint = {
  "fight-gear": "#d9d9d9",
  leather: "#cfc7bd",
  instruments: "#d6d9dc",
  site: "#cfcfcf",
};
const kinds = { main: "MAIN PHOTO", side: "SIDE VIEW", detail: "DETAIL CLOSE-UP", branding: "BRANDING CLOSE-UP" };

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

for (const p of found) {
  // only <folder>/<file> images are generated; root-level photos (banners, tiles) are always real photos
  if (!/^\/images\/[^/]+\/.+\.webp$/.test(p)) continue;
  const file = path.join(pub, p);
  if (fs.existsSync(file)) continue;
  fs.mkdirSync(path.dirname(file), { recursive: true });

  const [, , folder, name] = p.match(/^\/images\/([^/]+)\/(.+)\.webp$/) ? ["", "", ...p.match(/^\/images\/([^/]+)\/(.+)\.webp$/).slice(1)] : [];
  const isSite = folder === "site";
  const dark = isSite && (name === "hero" || name.startsWith("banner") || name === "about-banner");
  const [w, h] = isSite ? (name.startsWith("tile") ? [1200, 1500] : name === "og-default" ? [1200, 630] : [1600, 1000]) : [1200, 1500];
  const kindKey = Object.keys(kinds).find((k) => name.endsWith("-" + k));
  const title = (kindKey ? name.slice(0, -kindKey.length - 1) : name).replace(/-/g, " ").toUpperCase();
  const sub = kindKey ? kinds[kindKey] : isSite ? "SITE IMAGE" : "";
  const bg = dark ? "#2b2b2b" : tint[folder] ?? "#d9d9d9";
  const fg = dark ? "#ffffff" : "#111111";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <rect x="${w * 0.08}" y="${h * 0.08}" width="${w * 0.84}" height="${h * 0.84}" fill="none" stroke="${fg}" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="14 12"/>
    <text x="50%" y="46%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${Math.round(w * 0.028)}" letter-spacing="4" fill="${fg}">${esc(title)}</text>
    <text x="50%" y="53%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${Math.round(w * 0.022)}" letter-spacing="4" fill="#b8975a">${esc(sub)}</text>
    <text x="50%" y="60%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(w * 0.018)}" letter-spacing="3" fill="${fg}" fill-opacity="0.6">PLACEHOLDER - REPLACE WITH REAL PHOTO</text>
  </svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 70 }).toFile(file);
  console.log("created", p);
}
