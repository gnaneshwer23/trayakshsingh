// Makes small WebP copies of every portfolio photo for fast mobile loading.
// public/images/<name>.png -> public/images/opt/<name>-640.webp and -1280.webp
// Output strips all metadata (sharp's default), so no location data can leak.
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'public/images');
const OUT = path.join(SRC, 'opt');
await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g)$/i.test(f));
let made = 0;
for (const f of files) {
  const name = f.replace(/\.[^.]+$/, '');
  const srcStat = await stat(path.join(SRC, f));
  for (const w of [640, 1280]) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    const fresh = await stat(out).then((s) => s.mtimeMs >= srcStat.mtimeMs).catch(() => false);
    if (fresh) continue;
    await sharp(path.join(SRC, f)).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    made++;
  }
}
console.log(`images: ${files.length} photos, ${made} WebP files written`);
