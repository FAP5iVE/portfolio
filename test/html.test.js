import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HtmlValidate } from 'html-validate';
import { build } from '../build.js';
import { sandbox, walk } from './helpers.js';

test('html-validate: every generated page is valid HTML', async () => {
  const root = sandbox();
  await build({ root, drafts: true, quiet: true });
  const v = new HtmlValidate({ extends: ['html-validate:recommended'], rules: { 'doctype-style': 'off', 'long-title': 'off', 'no-trailing-whitespace': 'off', 'void-style': 'off', 'prefer-native-element': 'error', 'no-inline-style': 'error', 'wcag/h30': 'error', 'heading-level': 'error', 'no-redundant-role': 'error' } });
  const problems = [];
  for (const f of walk(join(root, 'dist')).filter((x) => x.endsWith('.html'))) {
    const report = await v.validateString(readFileSync(f, 'utf8'), f);
    for (const r of report.results) for (const m of r.messages) problems.push(`${f.split('dist')[1]}:${m.line}:${m.column} ${m.ruleId}: ${m.message}`);
  }
  assert.deepEqual(problems, []);
});
