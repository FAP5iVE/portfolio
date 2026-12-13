// Screenshots pages in both themes at desktop and phone widths. Usage: node lab/shoot.mjs outDir [path ...]
import { chromium } from 'playwright-core';
import { serve } from '../tools/serve.js';
import { mkdirSync } from 'node:fs';

const [outDir = 'lab/shots', ...paths] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const server = await serve('dist', 8790);
const browser = await chromium.launch({ channel: 'chrome' });
const sizes = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
for (const path of paths.length ? paths : ['/']) {
  for (const [sizeName, viewport] of Object.entries(sizes)) {
    for (const scheme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(`http://localhost:8790${path}`);
      await page.evaluate(() => document.fonts.ready);
      const name = `${path.replace(/\//g, '_') || '_'}-${sizeName}-${scheme}.png`;
      await page.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      await ctx.close();
    }
  }
}
await browser.close(); server.close();
