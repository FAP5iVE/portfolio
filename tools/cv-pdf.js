// Makes the two CV PDFs from data/cv.json with the installed Chrome. Run: npm run cv:pdf
// Output: assets/cv/<name>.pdf plus <name>.pdf.sha256, the hash of the public CV data. The build refuses
// a PDF whose hash does not match the data, so a stale CV cannot be published.
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { publicCv, cvHash, VARIANTS, pdfName } from './cv.js';
import { pdfDocument } from './cv-render.js';

const here = dirname(fileURLToPath(import.meta.url));
const FONTS = [
  ['Portfolio Display', 'archivo-display.woff2', '900', 'normal'],
  ['Portfolio Sans', 'archivo-ui.woff2', '400 800', 'normal'],
  ['Portfolio Serif', 'source-serif-roman.woff2', '400 700', 'normal'],
  ['Portfolio Serif', 'source-serif-italic.woff2', '400 700', 'italic'],
];

export async function makeCvPdfs({ root = join(here, '..'), quiet = false } = {}) {
  const cv = JSON.parse(readFileSync(join(root, 'data/cv.json'), 'utf8'));
  const c = publicCv(cv);
  const css = readFileSync(join(here, 'print/cv-pdf.css'), 'utf8');
  const fonts = FONTS.map(([family, file, weight, style]) => ({ family, weight, style, data: readFileSync(join(root, 'assets/fonts', file)).toString('base64') }));
  const outDir = join(root, 'assets/cv');
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  const made = [];
  try {
    for (const v of VARIANTS) {
      const page = await browser.newPage();
      await page.setContent(pdfDocument(c, v, { css, fonts }), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const footer = `<div style="width:100%;font:7.5pt Arial,sans-serif;color:#444;text-align:center">${c.person.name}, CV, page <span class="pageNumber"></span> of <span class="totalPages"></span></div>`;
      const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: footer });
      const file = join(outDir, pdfName(v));
      writeFileSync(file, pdf);
      writeFileSync(`${file}.sha256`, cvHash(cv) + '\n');
      made.push({ variant: v, file, bytes: pdf.length });
      await page.close();
    }
  } finally { await browser.close(); }
  if (!quiet) for (const m of made) console.log(`${m.file}  ${(m.bytes / 1000).toFixed(1)} KB`);
  return made;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await makeCvPdfs();
