// Renders the Night theme in several palettes side by side and prints WCAG contrast for each.
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { serve } from '../tools/serve.js';

const V = {
  'A  Signal (plan): near-black + lime':  { ground: '#0b0d0c', ink: '#edefe8', muted: '#9aa39a', accent: '#d7ff3a', soft: '#2a302c' },
  'B  Soldermask: PCB green + gold':       { ground: '#0d2b22', ink: '#eef1e7', muted: '#a9bbb0', accent: '#e2b24a', soft: '#2c4a3f' },
  'C  Blueprint: drawing blue + pale line': { ground: '#0e2a47', ink: '#e9f0f6', muted: '#a3b6c8', accent: '#8fd8ea', soft: '#26486b' },
  'D  Same red: warm black + Day red':     { ground: '#181514', ink: '#f2eee8', muted: '#a89f96', accent: '#ff5a4d', soft: '#36302d' },
};
import { contrast } from '../tools/contrast.js';

const server = await serve('dist', 8791);
const browser = await chromium.launch({ channel: 'chrome' });
const shots = [];
for (const [name, v] of Object.entries(V)) {
  const css = `:root[data-theme="night"]{--ground:${v.ground};--ink:${v.ink};--muted:${v.muted};--accent:${v.accent};--accent-ink:${v.ground};--rule:${v.ink};--rule-soft:${v.soft};--block-bg:transparent;--block-line:${v.accent}}`;
  console.log(name.padEnd(42), 'ink', contrast(v.ink, v.ground).toFixed(1), '| muted', contrast(v.muted, v.ground).toFixed(1), '| accent', contrast(v.accent, v.ground).toFixed(1));
  const row = {};
  for (const [k, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('http://localhost:8791/');
    await page.evaluate(() => { document.documentElement.dataset.theme = 'night'; });
    await page.addStyleTag({ content: css });
    await page.evaluate(() => document.fonts.ready);
    row[k] = await page.screenshot();
    await ctx.close();
  }
  shots.push({ name, ...row });
}
await browser.close(); server.close();

const W = 560, PW = 250, pad = 24, label = 36;
const dH = Math.round(900 * W / 1440), pH = Math.round(844 * PW / 390);
const sheetW = pad + shots.length * (W + pad), sheetH = pad + label + dH + pad + pH + pad;
const layers = [];
let x = pad;
for (const s of shots) {
  layers.push({ input: await sharp(s.desktop).resize(W).toBuffer(), left: x, top: pad + label });
  layers.push({ input: await sharp(s.phone).resize(PW).toBuffer(), left: x, top: pad + label + dH + pad });
  const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${label}"><text x="0" y="24" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="700" fill="#111">${s.name.replace(/&/g, '&amp;')}</text></svg>`);
  layers.push({ input: text, left: x, top: pad });
  x += W + pad;
}
await sharp({ create: { width: sheetW, height: sheetH, channels: 3, background: '#ffffff' } }).composite(layers).png().toFile('lab/night-options.png');
console.log('wrote lab/night-options.png', sheetW + 'x' + sheetH);
