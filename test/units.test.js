import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse, need } from '../tools/frontmatter.js';
import { lintCopy } from '../tools/lint-copy.js';
import { bitsFor, pulsePath } from '../tools/pulse.js';
import { cvHash, publicCv, checkPdfs } from '../tools/cv.js';
import { contrast } from '../tools/contrast.js';
import { render } from '../tools/template.js';

test('front matter: reads text, booleans, null and lists', () => {
  const { data, body } = parse('---\ntitle: Hello\ndraft: true\nyear: null\ntags: [a, b]\n---\nBody', 'x.md');
  assert.deepEqual(data, { title: 'Hello', draft: true, year: null, tags: ['a', 'b'] });
  assert.equal(body, 'Body');
});
test('front matter: errors name the file and line', () => {
  assert.throws(() => parse('---\nnot a field\n---\n', 'post.md'), /post\.md:2/);
  assert.throws(() => parse('no block', 'post.md'), /post\.md: front matter missing/);
  assert.throws(() => need({ title: 'x' }, 'p.md', ['summary']), /needs "summary"/);
});

test('template: escapes by default, raw with triple braces, stops on a missing value', () => {
  assert.equal(render('{{a}} {{{a}}}', { a: '<b>' }), '&lt;b&gt; <b>');
  assert.equal(render('{{{a}}}', { a: '{{b}}' }), '{{b}}', 'raw content is not read again');
  assert.throws(() => render('{{missing}}', {}), /no value given for \{\{missing\}\}/);
});

test('copy lint: banned words fail, allow comment passes, stock phrases only warn', () => {
  assert.equal(lintCopy('<p>I am passionate about robust systems.</p>', 'p').errors.length, 2);
  assert.equal(lintCopy('<!-- lint-allow: journey --><p>The journey home.</p>', 'p').errors.length, 0);
  const r = lintCopy("<p>This is not just a site but a tapestry.</p>", 'p');
  assert.equal(r.errors.length, 0);
  assert.ok(r.warnings.length >= 2);
  assert.equal(lintCopy('<p>Plain words, one number: 7.5 em.</p>', 'p').errors.length, 0);
  assert.equal(lintCopy('<p>[NEEDS: a sentence]</p>', 'p').needs.length, 1);
  assert.equal(lintCopy('<script>var leverage=1</script><p>fine</p>', 'p').errors.length, 0, 'script text is not copy');
});

test('pulse: the handle is a real UART frame, 8N1, least significant bit first', () => {
  const bits = bitsFor('F'); // 0x46 = 01000110
  // two idle bits, start 0, data 0,1,1,0,0,0,1,0 (0x46 read from the low bit), stop 1, two idle bits
  assert.deepEqual(bits, [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1]);
  assert.equal(bitsFor('FAP5iVE').length, 2 + 70 + 2);
  const { d, width } = pulsePath('FAP5iVE');
  assert.match(d, /^M0 4/);
  assert.equal(width, 740);
});

const cv = JSON.parse(readFileSync('data/cv.json', 'utf8'));
test('cv hash: ignores working notes, changes when public content changes', () => {
  const h = cvHash(cv);
  const notes = structuredClone(cv); notes.openItems.push('x'); notes.meta.updated = '2030-01-01'; notes.experience[0].points[0].confirm = 'check';
  assert.equal(cvHash(notes), h);
  const edited = structuredClone(cv); edited.experience[0].role = 'Changed';
  assert.notEqual(cvHash(edited), h);
  assert.equal(JSON.stringify(publicCv(cv)).includes('"confirm"'), false);
  assert.equal(JSON.stringify(publicCv(cv)).includes('"openItems"'), false);
});
test('cv pdf check: missing is a warning before launch and an error after', () => {
  assert.equal(checkPdfs(cv, '/nonexistent', false).errors.length, 0);
  assert.equal(checkPdfs(cv, '/nonexistent', false).warnings.length, 2);
  assert.equal(checkPdfs(cv, '/nonexistent', true).errors.length, 2);
});

test('contrast: both themes meet WCAG 2.1 AA for text, and 3:1 for the accent line', () => {
  const css = readFileSync('assets/css/tokens.css', 'utf8');
  const tok = {};
  for (const m of css.matchAll(/--([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/g)) tok[m[1]] = { day: m[2], night: m[3] };
  for (const theme of ['day', 'night']) {
    const c = (n) => tok[n][theme];
    assert.ok(contrast(c('ink'), c('ground')) >= 7, `${theme} ink on ground`);
    assert.ok(contrast(c('muted'), c('ground')) >= 4.5, `${theme} muted on ground`);
    assert.ok(contrast(c('accent-ink'), c('accent')) >= 4.5, `${theme} text on accent`);
    assert.ok(contrast(c('accent'), c('ground')) >= 3, `${theme} accent on ground (graphics)`);
    assert.ok(contrast(c('rule-soft'), c('ground')) >= 1.2, `${theme} soft rule is visible`);
  }
});
