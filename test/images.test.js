import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { processImages, picture } from '../tools/images.js';

test('images: AVIF, WebP and JPEG at several widths, with width, height and alt', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'img-'));
  mkdirSync(join(dir, 'src'));
  // A smooth gradient stands in for a portrait.
  const raw = Buffer.alloc(1200 * 1500 * 3);
  for (let y = 0; y < 1500; y++) for (let x = 0; x < 1200; x++) { const i = (y * 1200 + x) * 3; raw[i] = x / 5; raw[i + 1] = y / 6; raw[i + 2] = 128; }
  writeFileSync(join(dir, 'src', 'portrait.jpg'), await sharp(raw, { raw: { width: 1200, height: 1500, channels: 3 } }).jpeg().toBuffer());
  const map = await processImages(join(dir, 'src'), join(dir, 'out'));
  const e = map['portrait.jpg'];
  assert.equal(e.width, 1200); assert.equal(e.height, 1500);
  assert.deepEqual([...new Set(e.files.map((f) => f.format))].sort(), ['avif', 'jpg', 'webp']);
  assert.ok(e.files.every((f) => existsSync(join(dir, 'out', f.file))));
  const best = e.files.find((f) => f.format === 'avif' && f.w === 960);
  assert.ok(best.bytes < 60_000, `portrait AVIF at 960 px is ${best.bytes} bytes, budget 60000`);
  const html = picture(e, 'A test portrait');
  assert.match(html, /width="1200" height="1500" alt="A test portrait"/);
  assert.match(html, /type="image\/avif"/);
});
