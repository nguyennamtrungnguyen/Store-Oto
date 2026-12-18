// Chuyển bộ ảnh chụp thực tế của Cơ Sở Mâm Lốp Anh Bảy sang WebP đa kích thước + og.jpg
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const rawDir = "scripts/raw-anhvalop";
const outDir = "public/images";

await mkdir(outDir, { recursive: true });

const jobs = [
  {
    // Ảnh toàn cảnh ngang 4:3 mặt tiền tiệm Anh Bảy cạnh cây xăng trên QL14 (1280x960) - NỀN CHÍNH HERO
    src: "anh-hero.jpg",
    name: "hero",
    widths: [640, 1280],
    aspect: 4 / 3,
  },
  {
    // Ảnh cận cảnh bảng hiệu & bên trong xưởng Cơ Sở Mâm Lốp Anh Bảy (720x1600)
    src: "1797568227202_206992396563194533_2031793306199216456_3eec5e464e528db4a3b14be98ebfa581.jpg",
    name: "tiem-anh-bay",
    extract: { left: 0, top: 340, width: 720, height: 1220 },
    widths: [480, 720],
    aspect: 720 / 1220,
  },
  {
    // Mâm sắt ô tô thực tế (1536x2048)
    src: "1797568227167_206992396563194533_2031793306199216456_4c3e6840ab5bcbe475943101b286fc7e.jpg",
    name: "mam",
    extract: { left: 0, top: 40, width: 1536, height: 1440 },
    widths: [480, 960],
    aspect: 1536 / 1440,
  },
  {
    // Lốp ô tô Westlake Terra Legend 265/65R17 (960x1280)
    src: "1797568227188_206992396563194533_2031793306199216456_d202a75ea23cedba8be049d6fa7a74a1.jpg",
    name: "lop",
    widths: [480, 960],
    aspect: 3 / 4,
  },
  {
    // Lốp mới nguyên tem Westlake SL399 265/60R18 (956x1276)
    src: "1797568227241_206992396563194533_2031793306199216456_1c2acb54523fbcfde2c9a31f484516f4.jpg",
    name: "lop-moi",
    widths: [480, 956],
    aspect: 956 / 1276,
  },
  {
    // Lốp tải lớn 11.00R20 MT359 xếp trong xưởng Anh Bảy (1536x2048)
    src: "1797568227136_206992396563194533_2031793306199216456_f38575f77978afcd89444fdbdef7f634.jpg",
    name: "va-lop",
    widths: [480, 960],
    aspect: 3 / 4,
  },
  {
    // Lốp dùng ruột 16PR TUBE TYPE JX369 lắp trên mâm (720x1600)
    src: "1797568227228_206992396563194533_2031793306199216456_5241c294578b67f3b35d6c0c862d0132.jpg",
    name: "ruot",
    extract: { left: 0, top: 180, width: 720, height: 1260 },
    widths: [480, 720],
    aspect: 720 / 1260,
  },
];

for (const job of jobs) {
  const inputPath = path.join(rawDir, job.src);
  for (const w of job.widths) {
    const h = Math.round(w / job.aspect);
    let pipeline = sharp(inputPath);
    if (job.extract) pipeline = pipeline.extract(job.extract);
    const outPath = path.join(outDir, `${job.name}-${w}.webp`);
    await pipeline.resize(w, h, { fit: "cover" }).webp({ quality: job.name === "hero" ? 84 : 78, effort: 6 }).toFile(outPath);
    console.log("✓", outPath, `${w}x${h}`);
  }
}

// Tạo ảnh Open Graph 1200x630 trực tiếp từ ảnh ngang toàn cảnh mặt tiền tiệm (anh-hero.jpg)
await sharp(path.join(rawDir, "anh-hero.jpg"))
  .extract({ left: 0, top: 170, width: 1280, height: 672 })
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile("public/og.jpg");
console.log("✓ public/og.jpg 1200x630");
