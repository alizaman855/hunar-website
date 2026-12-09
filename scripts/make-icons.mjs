import sharp from "sharp";
import fs from "node:fs";
const svg = fs.readFileSync("src/app/icon.svg");
const png = (s) => sharp(svg, { density: 384 }).resize(s, s).png().toBuffer();
fs.writeFileSync("src/app/icon.png", await png(512));
fs.writeFileSync("src/app/apple-icon.png", await png(180));
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((s, i) => {
  const o = 6 + i * 16;
  head[o] = s; head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(imgs[i].length, o + 8); head.writeUInt32LE(off, o + 12);
  off += imgs[i].length;
});
fs.writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...imgs]));
