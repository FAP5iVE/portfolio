import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync, writeFileSync, appendFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync } from 'node:zlib';
import { build, THEME_SCRIPT } from '../build.js';
import { sandbox, patchJson, walk } from './helpers.js';

const read = (root, p) => readFileSync(join(root, 'dist', p), 'utf8');

test('build: a normal build has no errors and makes every page type', async () => {
  const root = sandbox();
  const r = await build({ root, quiet: true });
  assert.deepEqual(r.errors, []);
  for (const p of ['index.html', 'work/index.html', 'writing/index.html', 'about/index.html', 'cv/index.html', 'hire/index.html', 'colophon/index.html', '404.html', 'feed.xml', 'robots.txt', '_headers']) {
    assert.ok(existsSync(join(root, 'dist', p)), `${p} exists`);
  }
  assert.equal(existsSync(join(root, 'dist/writing/how-this-site-is-built/index.html')), false, 'drafts stay out of a normal build');
  assert.ok(existsSync(join(root, 'dist/work/5ivestack-school-erp/index.html')), 'a case study with draft: false is published');
  assert.match(read(root, 'index.html'), /href="\/work\/5ivestack-school-erp\/"/);
});

test('build: --drafts adds case studies and the post', async () => {
  const root = sandbox();
  const r = await build({ root, drafts: true, quiet: true });
  assert.deepEqual(r.errors, []);
  assert.ok(existsSync(join(root, 'dist/work/5ivestack-school-erp/index.html')));
  assert.ok(existsSync(join(root, 'dist/writing/how-this-site-is-built/index.html')));
});

test('before launch: noindex everywhere, robots disallows, no sitemap, no canonical', async () => {
  const root = sandbox();
  await build({ root, quiet: true });
  assert.match(read(root, 'index.html'), /name="robots" content="noindex, nofollow"/);
  assert.match(read(root, 'robots.txt'), /Disallow: \//);
  assert.match(read(root, '_headers'), /X-Robots-Tag: noindex/);
  assert.equal(existsSync(join(root, 'dist/sitemap.xml')), false);
  assert.doesNotMatch(read(root, 'index.html'), /rel="canonical"/);
});

test('headers: the CSP allows exactly our own files plus the one inline script, by hash', async () => {
  const root = sandbox();
  await build({ root, quiet: true });
  const h = read(root, '_headers');
  const hash = createHash('sha256').update(THEME_SCRIPT).digest('base64');
  assert.ok(h.includes(`script-src 'self' 'sha256-${hash}'`));
  assert.match(h, /default-src 'none'/);
  assert.match(h, /frame-ancestors 'none'/);
  // every inline <script> in every page is either the theme script or JSON-LD data
  const root2 = join(root, 'dist');
  for (const f of walk(root2).filter((x) => x.endsWith('.html'))) {
    const html = readFileSync(f, 'utf8');
    for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/ld\+json/.test(m[1])) continue;
      assert.equal(m[2], THEME_SCRIPT, `${f}: unexpected inline script`);
    }
    assert.doesNotMatch(html, /\sstyle="/, `${f}: inline style would break the CSP`);
    assert.doesNotMatch(html, /\son\w+="/, `${f}: inline event handler would break the CSP`);
  }
});

test('structured data: one connected graph, parses, and matches the visible name', async () => {
  const root = sandbox();
  await build({ root, quiet: true });
  for (const f of walk(join(root, 'dist')).filter((x) => x.endsWith('index.html'))) {
    const html = readFileSync(f, 'utf8');
    const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(m, `${f} has JSON-LD`);
    const g = JSON.parse(m[1])['@graph'];
    const person = g.find((n) => n['@type'] === 'Person');
    assert.equal(person.name, 'Fyaupi Guthrie Mwenelupembe');
    assert.equal(person.alternateName, 'FAP5iVE');
    assert.ok(html.includes(person.name), `${f} shows the name it declares`);
    assert.ok(g.find((n) => n['@type'] === 'WebSite'));
  }
});

test('budgets: HTML under 30 KB, CSS under 25 KB, JS under 10 KB (Brotli)', async () => {
  const root = sandbox();
  const r = await build({ root, drafts: true, quiet: true });
  assert.ok(r.sizes.css < 25_000, `css ${r.sizes.css}`);
  assert.ok(r.sizes.js < 10_000, `js ${r.sizes.js}`);
  for (const p of r.written) assert.ok(brotliCompressSync(Buffer.from(p.html)).length < 30_000, `${p.url} html`);
  const fonts = walk(join(root, 'dist/assets/fonts')).reduce((n, f) => n + readFileSync(f).length, 0);
  assert.ok(fonts < 130_000, `fonts ${fonts}`);
});

test('launch: needs a real https url, fills the sitemap and canonical, and refuses leftover placeholders', async () => {
  const bad = sandbox((r) => patchJson(r, 'data/site.json', (s) => { s.launched = true; s.url = null; }));
  await assert.rejects(build({ root: bad, quiet: true }), /"url" must be the https address/);

  const root = sandbox((r) => { patchJson(r, 'data/site.json', (s) => { s.launched = true; s.url = 'https://example.org'; }); rmSync(join(r, 'assets/cv'), { recursive: true, force: true }); });
  const res = await build({ root, quiet: true });
  assert.ok(res.errors.some((e) => /NEEDS/.test(e)), 'placeholders block launch');
  assert.ok(res.errors.some((e) => /CV PDF missing/.test(e)), 'missing CV PDFs block launch');
  assert.match(read(root, 'sitemap.xml'), /<loc>https:\/\/example\.org\/cv\/<\/loc>/);
  assert.match(read(root, 'index.html'), /<link rel="canonical" href="https:\/\/example\.org\/">/);
  assert.match(read(root, 'robots.txt'), /Sitemap: https:\/\/example\.org\/sitemap\.xml/);
  assert.doesNotMatch(read(root, '_headers'), /noindex/);
});

test('checks: banned words, broken links, and images without alt text stop the build', async () => {
  let root = sandbox((r) => appendFileSync(join(r, 'content/pages/about.md'), '\nI am passionate about this.\n'));
  assert.ok((await build({ root, quiet: true })).errors.some((e) => /banned word "passionate"/.test(e)));

  root = sandbox((r) => appendFileSync(join(r, 'content/pages/about.md'), '\n[nowhere](/nope/)\n'));
  assert.ok((await build({ root, quiet: true })).errors.some((e) => /broken link "\/nope\/"/.test(e)));

  root = sandbox((r) => appendFileSync(join(r, 'content/pages/about.md'), '\n![](photo.jpg)\n'));
  await assert.rejects(build({ root, quiet: true }), /no alt text/);

  root = sandbox((r) => appendFileSync(join(r, 'content/pages/about.md'), '\n![A photo](missing.jpg)\n'));
  await assert.rejects(build({ root, quiet: true }), /not found in assets\/img\/src/);
});

test('cv: a stale PDF fails the build; a matching one is published', async () => {
  const root = sandbox();
  const dir = join(root, 'assets/cv');
  const { mkdirSync } = await import('node:fs');
  const { cvHash } = await import('../tools/cv.js');
  mkdirSync(dir, { recursive: true });
  const name = 'fyaupi-guthrie-mwenelupembe-cv-industry.pdf';
  writeFileSync(join(dir, name), '%PDF-1.4 test');
  writeFileSync(join(dir, name + '.sha256'), 'stale');
  assert.ok((await build({ root, quiet: true })).errors.some((e) => /out of date/.test(e)));
  writeFileSync(join(dir, name + '.sha256'), cvHash(JSON.parse(readFileSync(join(root, 'data/cv.json'), 'utf8'))));
  const r = await build({ root, quiet: true });
  assert.ok(!r.errors.some((e) => /out of date/.test(e)));
  assert.ok(existsSync(join(root, 'dist/cv', name)));
  assert.match(read(root, 'cv/index.html'), /Download CV, experience first/);
});

test('cv page: shows public content only', async () => {
  const root = sandbox();
  await build({ root, quiet: true });
  const html = read(root, 'cv/index.html');
  assert.match(html, /Malawi University of Business and Applied Sciences/);
  assert.match(html, /3 Jun 2024 to 30 Aug 2024/);
  assert.match(html, /References available on request/);
  for (const secret of ['+265', 'hgombachika', 'jimmiebanda', 'Private Bag', 'openItems']) assert.ok(!html.includes(secret), `${secret} must not appear`);
});

test('work list: projects with an order come first, then the rest by year', async () => {
  const root = sandbox();
  await build({ root, quiet: true });
  const slugs = [...read(root, 'work/index.html').matchAll(/class="row-title"><a href="\/work\/([a-z0-9-]+)\//g)].map((m) => m[1]);
  assert.deepEqual(slugs.slice(0, 3), ['5ivestack-school-erp', 'baremetal-os', 'smart-door-and-fan']);
  assert.equal(slugs.length, 7, 'all seven projects are listed');
});
