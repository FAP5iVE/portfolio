import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { build } from '../build.js';
import { serve } from '../tools/serve.js';
import { sandbox, launch } from './helpers.js';

const PAGES = ['/', '/work/', '/work/5ivestack-school-erp/', '/writing/', '/writing/how-this-site-is-built/', '/about/', '/cv/', '/hire/', '/colophon/', '/404.html'];
let ctx;
test.before(async () => {
  const root = sandbox();
  await build({ root, drafts: true, quiet: true });
  const browser = await launch();
  const server = await serve(join(root, 'dist'), 8793);
  ctx = { browser, server };
});
test.after(async () => { await ctx?.browser?.close(); ctx?.server?.close(); });

const url = (p) => `http://localhost:8793${p}`;

test('accessibility: axe finds no WCAG 2.1 A or AA failures, in both themes, desktop and phone', async (t) => {
  if (!ctx.browser) return t.skip('no Chrome found');
  const failures = [];
  for (const scheme of ['light', 'dark']) {
    for (const viewport of [{ width: 1280, height: 800 }, { width: 360, height: 740 }]) {
      const c = await ctx.browser.newContext({ colorScheme: scheme, viewport, reducedMotion: 'reduce' });
      const page = await c.newPage();
      for (const p of PAGES) {
        await page.goto(url(p));
        await page.evaluate(() => document.fonts.ready);
        const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        for (const v of r.violations) failures.push(`${scheme} ${viewport.width}px ${p}: ${v.id} (${v.nodes.length}) ${v.nodes[0].target}`);
      }
      await c.close();
    }
  }
  assert.deepEqual(failures, []);
});

test('layout: nothing scrolls sideways at 320 px, with the display name still inside the column', async (t) => {
  if (!ctx.browser) return t.skip('no Chrome found');
  const c = await ctx.browser.newContext({ viewport: { width: 320, height: 640 } });
  const page = await c.newPage();
  const bad = [];
  for (const p of PAGES) {
    await page.goto(url(p));
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) bad.push(`${p} overflows by ${over}px`);
  }
  await page.goto(url('/'));
  await page.evaluate(() => document.fonts.ready);
  const fit = await page.evaluate(() => {
    const spans = [...document.querySelectorAll('.name span')];
    const col = document.querySelector('.hero').getBoundingClientRect();
    return spans.map((s) => { const r = document.createRange(); r.selectNodeContents(s); const b = r.getBoundingClientRect(); return b.right <= col.right + 1 && b.left >= col.left - 1; });
  });
  assert.deepEqual(bad, []);
  assert.deepEqual(fit, [true, true]);
  await c.close();
});

test('the longest name line fills the column at every width (within 4 percent)', async (t) => {
  if (!ctx.browser) return t.skip('no Chrome found');
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    const c = await ctx.browser.newContext({ viewport: { width, height: 800 } });
    const page = await c.newPage();
    await page.goto(url('/'));
    await page.evaluate(() => document.fonts.ready);
    const ratio = await page.evaluate(() => {
      const span = document.querySelectorAll('.name span')[1];
      const r = document.createRange(); r.selectNodeContents(span);
      return r.getBoundingClientRect().width / document.querySelector('.hero').getBoundingClientRect().width;
    });
    // hero has padding; compare with the content width instead
    const content = await page.evaluate(() => { const h = document.querySelector('.hero'); const cs = getComputedStyle(h); return h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); });
    const used = await page.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelectorAll('.name span')[1]); return r.getBoundingClientRect().width; });
    assert.ok(used / content > 0.96 && used / content <= 1.005, `${width}px: name fills ${(100 * used / content).toFixed(1)}% of the column (raw ratio ${ratio.toFixed(2)})`);
    await c.close();
  }
});

test('behaviour: theme switch works and is remembered; page works with scripts off; no CSP violations', async (t) => {
  if (!ctx.browser) return t.skip('no Chrome found');
  const c = await ctx.browser.newContext({ colorScheme: 'light', viewport: { width: 1280, height: 800 } });
  const page = await c.newPage();
  const problems = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(String(e)));
  await page.goto(url('/'));
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert.equal(await bg(), 'rgb(255, 255, 255)');
  await page.click('[data-theme-toggle]');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'night');
  assert.equal(await bg(), 'rgb(13, 43, 34)');
  await page.reload();
  assert.equal(await bg(), 'rgb(13, 43, 34)', 'choice is remembered');
  await page.click('[data-theme-toggle]');
  assert.equal(await bg(), 'rgb(255, 255, 255)');
  assert.deepEqual(problems, []);
  await c.close();

  const off = await ctx.browser.newContext({ javaScriptEnabled: false });
  const p2 = await off.newPage();
  await p2.goto(url('/work/'));
  assert.ok(await p2.locator('.row').count() > 1, 'rows show without JavaScript');
  assert.equal(await p2.locator('[data-theme-toggle]').isVisible(), false, 'the toggle stays hidden without JavaScript');
  await off.close();
});

test('behaviour: work filter hides and shows rows', async (t) => {
  if (!ctx.browser) return t.skip('no Chrome found');
  const c = await ctx.browser.newContext();
  const page = await c.newPage();
  await page.goto(url('/work/'));
  const visible = () => page.locator('.row:visible').count();
  const all = await visible();
  await page.click('button[data-kind="embedded"]');
  assert.equal(await visible(), 1);
  await page.click('button[data-kind="all"]');
  assert.equal(await visible(), all);
  await c.close();
});

test('motion: the line is drawn once and stays put when reduced motion is on', async (t) => {
  if (!ctx.browser) return t.skip('no Chrome found');
  const still = await ctx.browser.newContext({ reducedMotion: 'reduce' });
  const p = await still.newPage();
  await p.goto(url('/'));
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.pulse')).animationName), 'none');
  const moving = await ctx.browser.newContext({ reducedMotion: 'no-preference' });
  const q = await moving.newPage();
  await q.goto(url('/'));
  assert.notEqual(await q.evaluate(() => getComputedStyle(document.querySelector('.pulse')).animationName), 'none');
  await still.close(); await moving.close();
});
