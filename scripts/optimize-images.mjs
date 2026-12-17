// Chuyển ảnh gốc (jpg/png) sang WebP nhiều kích thước + tạo ảnh Open Graph 1200x630.
// Dùng: node scripts/optimize-images.mjs <thư-mục-ảnh-gốc>
// Tên file gốc phải là: hero, va-lop, mam, lop, ruot, xuong, bom-hoi (đuôi .jpg/.jpeg/.png/.webp)
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const srcDir = process.argv[2] ?? "scripts/source-images";
const outDir = "public/images";
const config = {
  hero: { widths: [640, 1280, 1920], ratio: 16 / 9 },
  default: { widths: [480, 960], ratio: 4 / 3 },
};

await mkdir(outDir, { recursive: true });
const files = (await readdir(srcDir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name.toLowerCase();
  const { widths, ratio } = config[name] ?? config.default;
  const input = path.join(srcDir, file);
  for (const w of widths) {
    const h = Math.round(w / ratio);
    const out = path.join(outDir, `${name}-${w}.webp`);
    await sharp(input).resize(w, h, { fit: "cover" }).webp({ quality: w > 1000 ? 68 : 72, effort: 6 }).toFile(out);
    console.log("✓", out);
  }
  if (name === "hero") {
    await sharp(input).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toFile("public/og.jpg");
    console.log("✓ public/og.jpg");
  }
}
