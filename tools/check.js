import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

// Fails on: internal links or assets that do not exist, missing #anchors, images without alt text.
export function checkSite(dist) {
  const errors = [];
  const files = walk(dist);
  const htmlFiles = files.filter((f) => f.endsWith('.html'));
  const ids = {};
  const pages = {};
  for (const f of htmlFiles) {
    const html = readFileSync(f, 'utf8');
    const url = '/' + f.slice(dist.length + 1).replace(/index\.html$/, '');
    pages[url] = html;
    ids[url] = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  }
  const exists = (p) => {
    const clean = p.replace(/\/$/, '');
    return existsSync(join(dist, p, 'index.html')) || (/\.[a-z0-9]+$/i.test(clean) && existsSync(join(dist, clean)));
  };
  for (const [url, html] of Object.entries(pages)) {
    for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
      const alt = m[0].match(/\salt="([^"]*)"/);
      if (!alt) errors.push(`${url}: <img> without alt: ${m[0].slice(0, 80)}`);
      else if (!alt[1].trim() && !/data-decorative/.test(m[0])) errors.push(`${url}: <img> with empty alt: ${m[0].slice(0, 80)}`);
    }
    for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const link = m[1];
      if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(link)) continue;
      const [path, hash] = link.split('#');
      const target = path === '' ? url : path;
      if (!target.startsWith('/')) { errors.push(`${url}: relative link "${link}". Use root-relative links.`); continue; }
      const t = target.split('?')[0];
      if (!exists(t) && !(t === '/' && pages['/'])) errors.push(`${url}: broken link "${link}"`);
      else if (hash && (ids[t.endsWith('/') ? t : t + '/'] || ids[t]) && !(ids[t.endsWith('/') ? t : t + '/'] || ids[t]).has(hash)) errors.push(`${url}: missing anchor "${link}"`);
    }
  }
  return { errors, pageCount: htmlFiles.length };
}
