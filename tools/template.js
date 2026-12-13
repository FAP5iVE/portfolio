import { esc } from './util.js';

// {{name}} is HTML-escaped. {{{name}}} is raw. A missing value stops the build.
// One regex pass, so raw content that contains braces is never re-read.
export function render(tpl, vars, name = 'template') {
  return tpl.replace(/\{\{\{\s*(\w+)\s*\}\}\}|\{\{\s*(\w+)\s*\}\}/g, (_, raw, safe) => {
    const key = raw || safe;
    if (!(key in vars)) throw new Error(`${name}: no value given for {{${key}}}`);
    const v = vars[key] == null ? '' : String(vars[key]);
    return raw ? v : esc(v);
  });
}
