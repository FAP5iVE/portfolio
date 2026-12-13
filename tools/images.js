import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, parse as parsePath } from 'node:path';
import { esc } from './util.js';

// Encoded files are kept here, keyed by the source file's content hash, so an unchanged photo is never encoded twice.
// Change CACHE_VERSION when the encoder settings below change.
const CACHE_VERSION = 'v1';
const CACHE = fileURLToPath(new URL(`../node_modules/.cache/portfolio-images-${CACHE_VERSION}/`, import.meta.url));

const WIDTHS = [480, 960, 1600];
const FORMATS = [
  ['avif', (s) => s.avif({ quality: 50, effort: 4 })],
  ['webp', (s) => s.webp({ quality: 72 })],
  ['jpg', (s) => s.jpeg({ quality: 72, mozjpeg: true })],
];

// Reads every jpg/png in srcDir, writes resized AVIF, WebP and JPEG into outDir with a content hash
// in the name, and returns a map: name -> { width, height, files: [{format, w, file, bytes}] }.
export async function processImages(srcDir, outDir) {
  const map = {};
  let names = [];
  try { names = readdirSync(srcDir).filter((f) => /\.(jpe?g|png)$/i.test(f)); } catch { return map; }
  mkdirSync(outDir, { recursive: true });
  for (const f of names) {
    const buf = readFileSync(join(srcDir, f));
    const meta = await sharp(buf).metadata();
    const hash = createHash('sha256').update(buf).digest('hex').slice(0, 8);
    const base = parsePath(f).name;
    const entry = { width: meta.width, height: meta.height, files: [] };
    for (const w of WIDTHS.filter((w) => w <= meta.width).concat(meta.width < WIDTHS[0] ? [meta.width] : [])) {
      for (const [format, apply] of FORMATS) {
        const file = `${base}.${hash}-${w}.${format}`;
        const cached = join(CACHE, file);
        let out;
        if (existsSync(cached)) out = readFileSync(cached);
        else {
          out = await apply(sharp(buf).rotate().resize({ width: w })).toBuffer();
          mkdirSync(CACHE, { recursive: true });
          writeFileSync(cached, out);
        }
        writeFileSync(join(outDir, file), out);
        entry.files.push({ format, w, file, bytes: out.length });
      }
    }
    map[f] = entry;
  }
  return map;
}

export function picture(entry, alt, { sizes = '100vw', eager = false, urlBase = '/assets/img/' } = {}) {
  const set = (fmt) => entry.files.filter((x) => x.format === fmt).map((x) => `${urlBase}${x.file} ${x.w}w`).join(', ');
  const jpg = entry.files.filter((x) => x.format === 'jpg');
  const fallback = jpg[Math.floor((jpg.length - 1) / 2)] ?? jpg[0];
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${urlBase}${fallback.file}" srcset="${set('jpg')}" sizes="${sizes}" width="${entry.width}" height="${entry.height}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
}
