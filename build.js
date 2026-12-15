// Builds dist/ from content/, data/, templates/ and assets/. Run: node build.js [--drafts] [--strict] [--out dir]
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync, copyFileSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { brotliCompressSync } from 'node:zlib';
import { parse, need } from './tools/frontmatter.js';
import { renderMarkdown } from './tools/markdown.js';
import { buildCss } from './tools/css.js';
import { processImages, picture } from './tools/images.js';
import { render } from './tools/template.js';
import { lintCopy } from './tools/lint-copy.js';
import { checkSite } from './tools/check.js';
import { sitemap, rss, robots, headers } from './tools/feeds.js';
import { graph, jsonLdTag } from './tools/jsonld.js';
import { checkPdfs, pdfName } from './tools/cv.js';
import { buildPages, STATUS, KIND } from './tools/pages.js';
import { kb, esc } from './tools/util.js';

const NAV = [['Work', '/work/'], ['Writing', '/writing/'], ['About', '/about/'], ['CV', '/cv/'], ['Hire', '/hire/']];
export const THEME_SCRIPT = "try{var t=localStorage.getItem('theme');if(t==='day'||t==='night')document.documentElement.dataset.theme=t}catch(e){}";
const br = (b) => brotliCompressSync(b).length;
const hash8 = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const md = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : []);

export async function build({ root = '.', out = 'dist', drafts = false, strict = false, quiet = false } = {}) {
  const R = (...p) => join(root, ...p);
  const O = (...p) => join(root, out, ...p);
  const log = (...a) => { if (!quiet) console.log(...a); };
  const errors = [], warnings = [];
  const site = json(R('data/site.json'));
  if (process.env.SITE_URL) site.url = process.env.SITE_URL;
  const cv = json(R('data/cv.json'));
  const hard = site.launched || strict; // placeholders are fatal once launched
  if (site.launched && !/^https:\/\//.test(site.url || '')) throw new Error('data/site.json: "launched" is true, so "url" must be the https address of the site.');

  rmSync(O(), { recursive: true, force: true });
  mkdirSync(O('assets/fonts'), { recursive: true });

  if (existsSync(R('public'))) cpSync(R('public'), O(), { recursive: true }); // favicon and other files served as-is

  // Fonts, CSS and script get a content hash in the name so they can be cached forever.
  const fontFiles = readdirSync(R('assets/fonts')).filter((f) => f.endsWith('.woff2'));
  const fontMap = {}, fontBytes = {};
  for (const f of fontFiles) {
    const buf = readFileSync(R('assets/fonts', f));
    const name = f.replace('.woff2', `.${hash8(buf)}.woff2`);
    writeFileSync(O('assets/fonts', name), buf);
    fontMap[f] = `/assets/fonts/${name}`; fontBytes[f] = buf.length;
  }
  let { css, warnings: cssWarn } = buildCss(R('assets/css/main.css'));
  cssWarn.forEach((w) => warnings.push(`css: ${w.message}`));
  for (const f of fontFiles) css = css.split(`/assets/fonts/${f}`).join(fontMap[f]);
  const cssHashed = `/assets/main.${hash8(css)}.css`;
  writeFileSync(O(cssHashed.slice(1)), css);
  const jsBuf = readFileSync(R('assets/js/site.js'));
  const jsHashed = `/assets/site.${hash8(jsBuf)}.js`;
  writeFileSync(O(jsHashed.slice(1)), jsBuf);
  const sizes = { css: br(Buffer.from(css)), js: br(jsBuf) };

  // Images
  const images = await processImages(R('assets/img/src'), O('assets/img'));
  const imageHtml = (href, alt, file) => {
    const e = images[href];
    if (!e) throw new Error(`${file}: image "${href}" not found in assets/img/src/.`);
    // Screenshots (png sources) are shown wider than the text and link to the largest copy, so small interface text stays legible.
    if (/\.png$/i.test(href)) {
      const big = e.files.filter((x) => x.format === 'jpg').at(-1);
      return `<a class="shot" href="/assets/img/${big.file}">${picture(e, alt, { sizes: '(min-width: 66rem) 62rem, calc(100vw - 2rem)' })}</a>`;
    }
    return picture(e, alt, { sizes: '(min-width: 44rem) 40rem, calc(100vw - 2rem)' });
  };
  const needsMark = (h) => h.replace(/\[NEEDS:([^\]]*)\]/g, '<span class="needs">[NEEDS:$1]</span>');

  // Content
  const items = (dir) => md(R(dir)).map((f) => {
    const file = `${dir}/${f}`;
    const { data, body } = parse(readFileSync(R(file), 'utf8'), file);
    need(data, file, ['title']);
    return { file, slug: f.replace(/\.md$/, ''), data, body };
  }).filter((x) => drafts || !x.data.draft);
  const work = items('content/work').map(({ file, slug, data, body }) => {
    if (!data.draft) {
      need(data, file, ['summary', 'kind', 'status', 'year']);
      if (!KIND[data.kind]) throw new Error(`${file}: kind must be one of ${Object.keys(KIND).join(', ')}.`);
      if (!STATUS[data.status]) throw new Error(`${file}: status must be one of ${Object.keys(STATUS).join(', ')}.`);
    }
    return { ...data, kind: data.kind || 'software', status: data.status || 'idea', year: data.year ?? 'TBC', summary: data.summary || '', url: `/work/${slug}/`, html: needsMark(renderMarkdown(body, file, imageHtml)) };
  }).sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99) || String(b.year).localeCompare(String(a.year)) || a.title.localeCompare(b.title));
  const posts = items('content/writing').map(({ file, slug, data, body }) => {
    need(data, file, ['summary', 'date', 'certainty']);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error(`${file}: date must look like 2026-12-13.`);
    if (!['built', 'tested', 'designed only', 'opinion'].includes(data.certainty)) throw new Error(`${file}: certainty must be built, tested, designed only or opinion.`);
    return { ...data, url: `/writing/${slug}/`, html: needsMark(renderMarkdown(body, file, imageHtml)) };
  }).sort((a, b) => b.date.localeCompare(a.date));
  const pages = {};
  for (const key of ['about', 'hire']) {
    const file = `content/pages/${key}.md`;
    const { data, body } = parse(readFileSync(R(file), 'utf8'), file);
    need(data, file, ['title', 'summary']);
    pages[key] = { ...data, html: needsMark(renderMarkdown(body, file, imageHtml)) };
  }

  // CV PDFs must have been made from the current data file.
  const pdf = checkPdfs(cv, R('assets/cv'), site.launched);
  errors.push(...pdf.errors); warnings.push(...pdf.warnings);
  if (site.launched && cv.contact.website !== site.url) errors.push(`data/cv.json contact.website (${cv.contact.website}) must equal data/site.json url (${site.url}), because the PDFs print it. Change it, then run npm run cv:pdf.`);
  for (const v of pdf.present) { mkdirSync(O('cv'), { recursive: true }); copyFileSync(R('assets/cv', pdfName(v)), O('cv', pdfName(v))); }

  const tpl = Object.fromEntries(readdirSync(R('templates')).map((f) => [f.replace('.html', ''), readFileSync(R('templates', f), 'utf8')]));
  const all = buildPages({ site, cv, work, posts, pages, images, pdfs: pdf.present, tpl });

  const base = (site.url || '').replace(/\/$/, '');
  const fontsFor = (html) => ['archivo-ui.woff2', ...(/class="name"/.test(html) ? ['archivo-display.woff2'] : []),
    ...(/class="(prose|cv)/.test(html) ? ['source-serif-roman.woff2'] : []), ...(/<(em|i|cite)[ >]/.test(html) && /class="prose/.test(html) ? ['source-serif-italic.woff2'] : []),
    ...(/<code|<pre/.test(html) ? ['martian-mono.woff2'] : [])];
  const nav = (url) => NAV.map(([label, href]) => `<li><a href="${href}"${url.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  const wrap = (p, body) => {
    const html = render(tpl.base, {
      lang: site.language, title: p.title, description: p.description, siteName: site.name, timezone: site.timezone, github: site.github, linkedinItem: site.linkedin ? `<li><a href="${esc(site.linkedin)}" rel="me noopener">LinkedIn</a></li>` : '',
      canonical: site.launched && p.indexable ? `<link rel="canonical" href="${esc(base + p.url)}">` : '',
      robots: site.launched ? '' : '<meta name="robots" content="noindex, nofollow">',
      preloads: [...(p.preload === 'display' ? ['archivo-display.woff2'] : []), 'archivo-ui.woff2', ...(/class="(prose|cv)/.test(body) ? ['source-serif-roman.woff2'] : [])].map((f) => `<link rel="preload" href="${fontMap[f]}" as="font" type="font/woff2" crossorigin>`).join('\n'), css: cssHashed, js: jsHashed,
      social: site.launched ? `<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:type" content="${p.kind === 'post' ? 'article' : 'website'}"><meta property="og:url" content="${esc(base + p.url)}"><meta name="twitter:card" content="summary">` : '',
      themeScript: THEME_SCRIPT, jsonld: p.kind === 'lost' ? '' : jsonLdTag(graph({ site, page: p })),
      homeCurrent: p.url === '/' ? ' aria-current="page"' : '', nav: nav(p.url), content: body, weight: '00.0',
    }, 'base');
    const used = fontsFor(html).reduce((n, f) => n + fontBytes[f], 0);
    const total = br(Buffer.from(html)) + sizes.css + sizes.js + used;
    return { html: html.replace('<span>00.0</span>', `<span>${kb(total)}</span>`), total };
  };

  const stats = { pages: [], builtDate: new Date().toISOString().slice(0, 10) };
  const written = [];
  const emit = (p, body) => {
    const { html, total } = wrap(p, body);
    const file = p.file || `${p.url.slice(1)}index.html`;
    mkdirSync(dirname(O(file)), { recursive: true });
    writeFileSync(O(file), html);
    written.push({ ...p, html });
    if (p.indexable) stats.pages.push({ url: p.url, kb: kb(total) });
  };
  for (const p of all.filter((x) => !x.late)) emit(p, p.body);
  const fontsTotal = Object.values(fontBytes).reduce((a, b) => a + b, 0);
  for (const p of all.filter((x) => x.late)) emit(p, p.late({ ...stats, cssKb: kb(sizes.css), jsKb: kb(sizes.js), fontsKb: kb(fontsTotal) }));

  // Copy lint on every finished page
  for (const p of written) if (p.title.length > 70) warnings.push(`${p.url}: title is ${p.title.length} characters. Search results cut it near 60. Shorten it.`);
  let needs = 0;
  for (const p of written) {
    const r = lintCopy(p.html, p.url);
    errors.push(...r.errors); warnings.push(...r.warnings); needs += r.needs.length;
  }
  if (needs) (hard ? errors : warnings).push(`${needs} [NEEDS: ...] placeholder${needs > 1 ? 's' : ''} still in the pages${hard ? '. They must be filled before launch.' : '.'}`);

  // Feeds, robots, headers
  const scriptHash = createHash('sha256').update(THEME_SCRIPT).digest('base64');
  writeFileSync(O('_headers'), headers(site, scriptHash));
  writeFileSync(O('robots.txt'), robots(site));
  writeFileSync(O('feed.xml'), rss({ ...site, url: site.url || '' }, posts, new Date()));
  if (site.launched) writeFileSync(O('sitemap.xml'), sitemap(site, written));

  const check = checkSite(O());
  errors.push(...check.errors);
  log(`Built ${check.pageCount} pages into ${out}/ (${drafts ? 'with' : 'without'} drafts). CSS ${kb(sizes.css)} KB, JS ${kb(sizes.js)} KB, fonts ${kb(fontsTotal)} KB.`);
  warnings.forEach((w) => log(`  warning: ${w}`));
  errors.forEach((e) => console.error(`  ERROR: ${e}`));
  return { errors, warnings, stats, sizes, written, out: O() };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2);
  const res = await build({ drafts: a.includes('--drafts'), strict: a.includes('--strict'), out: a.includes('--out') ? a[a.indexOf('--out') + 1] : 'dist' });
  if (res.errors.length) { console.error(`Build failed with ${res.errors.length} error${res.errors.length > 1 ? 's' : ''}.`); process.exit(1); }
}
