// Pre-optimises every image under public/images so the site never depends on
// Vercel's image-optimisation quota.
//  - converts jpg/jpeg/png/tiff/avif -> .webp (original is removed)
//  - resizes anything wider than 1600px
//  - writes src/data/image-meta.json (width/height/blur placeholder per image)
// Usage: npm run optimize-images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const MAX_WIDTH = 1600;
const QUALITY = 80;
const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const metaFile = path.join(root, "src", "data", "image-meta.json");
const exts = new Set([".jpg", ".jpeg", ".png", ".tif", ".tiff", ".avif", ".webp"]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const meta = {};
let converted = 0;

for (const file of walk(imagesDir)) {
  const ext = path.extname(file).toLowerCase();
  if (!exts.has(ext)) continue;

  const base = file.slice(0, -ext.length);
  const out = base + ".webp";
  const input = fs.readFileSync(file); // read into memory so the file is never locked while we overwrite it
  const info = await sharp(input).metadata();
  const needsWork = ext !== ".webp" || (info.width ?? 0) > MAX_WIDTH;

  let finalFile = file;
  if (needsWork) {
    const buf = await sharp(input)
      .rotate() // respect EXIF orientation
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toBuffer();
    fs.writeFileSync(out, buf);
    if (out !== file) fs.unlinkSync(file);
    finalFile = out;
    converted++;
    console.log("optimised", path.relative(root, out));
  }

  const finalBuf = fs.readFileSync(finalFile);
  const { width, height } = await sharp(finalBuf).metadata();
  const blur = await sharp(finalBuf)
    .resize({ width: 16 })
    .webp({ quality: 40 })
    .toBuffer();
  const key = "/" + path.relative(path.join(root, "public"), finalFile).split(path.sep).join("/");
  meta[key] = { w: width, h: height, blur: "data:image/webp;base64," + blur.toString("base64") };
}

const sorted = Object.fromEntries(Object.entries(meta).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(metaFile, JSON.stringify(sorted, null, 1) + "\n");
console.log(`Done. ${converted} file(s) converted, ${Object.keys(sorted).length} image(s) in image-meta.json`);
