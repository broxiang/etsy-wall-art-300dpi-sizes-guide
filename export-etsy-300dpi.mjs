import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RATIOS = [
  { id: "2x3_24x36in", w: 7200, h: 10800 },
  { id: "3x4_18x24in", w: 5400, h: 7200 },
  { id: "4x5_16x20in", w: 4800, h: 6000 },
  { id: "11x14in", w: 3300, h: 4200 },
  { id: "ISO_A1", w: 7016, h: 9933 },
  { id: "1x1_20x20in", w: 6000, h: 6000 },
];

const MAX_BYTES = Math.floor(19.2 * 1024 * 1024);

async function renderUnderLimit(input, w, h) {
  let low = 65;
  let high = 94;
  let best = null;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const buf = await sharp(input)
      .toColorspace("srgb")
      .resize(w, h, { fit: "cover", position: "attention" })
      .withMetadata({ density: 300 })
      .jpeg({ quality: mid, progressive: true, mozjpeg: mid <= 75 })
      .toBuffer();
    if (buf.byteLength <= MAX_BYTES) {
      best = { buf, q: mid };
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  if (!best) throw new Error(`Unable to fit ${w}x${h} under 19.2 MB at quality >= 65`);
  return best;
}

const [, , inputPath, outDir = "./etsy-output"] = process.argv;
if (!inputPath) {
  console.error("Usage: node export-etsy-300dpi.mjs <input-image> [output-dir]");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const base = path
  .basename(inputPath, path.extname(inputPath))
  .normalize("NFKD")
  .replace(/[^\x20-\x7E]/g, "")
  .replace(/[^A-Za-z0-9_-]+/g, "_")
  .slice(0, 32);

for (const r of RATIOS) {
  const { buf, q } = await renderUnderLimit(inputPath, r.w, r.h);
  const name = `${base}_${r.id}_300DPI.jpg`.slice(0, 68);
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log(`OK ${name} (${(buf.byteLength / 1024 / 1024).toFixed(2)} MB, q=${q}, 300 DPI sRGB)`);
}
