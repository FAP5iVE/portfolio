import { cpSync, mkdtempSync, writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

// A throwaway copy of the content, so tests can change data without touching the real files.
export function sandbox(edit = () => {}) {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-test-'));
  for (const d of ['data', 'content', 'templates', 'assets', 'public']) cpSync(d, join(root, d), { recursive: true });
  edit(root);
  return root;
}
export const patchJson = (root, file, fn) => {
  const p = join(root, file);
  const o = JSON.parse(readFileSync(p, 'utf8'));
  fn(o);
  writeFileSync(p, JSON.stringify(o, null, 2));
};
export const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

// Real Chrome, as installed. Returns null when none is available so browser tests can skip.
export async function launch() {
  for (const opts of [{ channel: 'chrome' }, process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : null]) {
    if (!opts) continue;
    try { return await chromium.launch(opts); } catch { /* try the next one */ }
  }
  return null;
}
