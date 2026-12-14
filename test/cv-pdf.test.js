import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { sandbox, launch, patchJson } from './helpers.js';
import { makeCvPdfs } from '../tools/cv-pdf.js';
import { cvHash, VARIANTS, pdfName } from '../tools/cv.js';
import { build } from '../build.js';

const pages = (buf) => (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;

test('cv:pdf makes both PDFs, stamped with the hash of the data they came from', async (t) => {
  const b = await launch();
  if (!b) return t.skip('no Chrome available');
  await b.close();
  const root = sandbox();
  const made = await makeCvPdfs({ root, quiet: true });
  assert.equal(made.length, 2);
  const cv = JSON.parse(readFileSync(join(root, 'data/cv.json'), 'utf8'));
  for (const v of VARIANTS) {
    const file = join(root, 'assets/cv', pdfName(v));
    const buf = readFileSync(file);
    assert.equal(buf.subarray(0, 5).toString(), '%PDF-');
    assert.equal(readFileSync(`${file}.sha256`, 'utf8').trim(), cvHash(cv));
    const n = pages(buf);
    assert.ok(n >= 1 && n <= 2, `${v} CV is ${n} pages, expected one or two`);
    assert.ok(buf.length < 400_000, `${v} CV is ${buf.length} bytes`);
  }
  assert.notDeepEqual(readFileSync(join(root, 'assets/cv', pdfName('industry'))), readFileSync(join(root, 'assets/cv', pdfName('academic'))), 'the two variants differ in section order');
});

test('a CV PDF made before a data edit is refused by the build', async (t) => {
  const b = await launch();
  if (!b) return t.skip('no Chrome available');
  await b.close();
  const root = sandbox();
  await makeCvPdfs({ root, quiet: true });
  patchJson(root, 'data/cv.json', (c) => { c.person.summary = 'A different summary.'; });
  const res = await build({ root, out: join(root, 'dist'), quiet: true });
  assert.ok(res.errors.some((e) => /out of date/.test(e)), 'stale PDF must be an error');
  assert.ok(existsSync(join(root, 'assets/cv', pdfName('industry'))));
});

test('a launched build refuses a CV that prints a different website address', () => {
  const root = sandbox((r) => patchJson(r, 'data/site.json', (s) => { s.launched = true; s.url = 'https://example.org'; }));
  return build({ root, out: join(root, 'dist'), quiet: true }).then((res) => {
    assert.ok(res.errors.some((e) => /contact\.website/.test(e)));
  });
});
