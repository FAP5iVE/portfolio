// Copy lint. Errors stop the build. Warnings print and do not.
// The error list is the banned list from the Master Plan. The warning list holds patterns that
// Wikipedia's "Signs of AI writing" guide describes as common in machine-written text.
const BANNED = [
  'passionate', 'leverag(?:e|es|ed|ing)', 'seamless(?:ly)?', 'cutting-edge', 'innovative', 'robust',
  'delve[sd]?', 'journey', 'unlock(?:s|ed|ing)?', 'elevat(?:e|es|ed|ing)', 'empower(?:s|ed|ing)?',
  'game-changer', "in today[’']s fast-paced world",
];
const BANNED_RE = new RegExp(`\\b(${BANNED.join('|')})(?![\\w-])`, 'gi');

const WARN = [
  [/\bnot (?:just|only|merely)\b[^.]{0,80}\bbut\b/gi, 'a "not just X but Y" construction'],
  [/\bmore than just\b/gi, '"more than just"'],
  [/\b(?:testament to|tapestry|stands as|plays an? (?:vital|crucial|pivotal|key) role|in the realm of|nestled|boasts|vibrant|dive into|deep dive|ever-evolving|at the end of the day|it(?:'|’)s important to note)\b/gi, 'a stock phrase'],
  [/\b(?:moreover|furthermore|additionally)\b/gi, 'a stock connector'],
  [/\bpivotal\b/gi, '"pivotal"'],
];

export function visibleText(html) {
  return html
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

// source: html or markdown. Allow a word on one page with <!-- lint-allow: journey -->.
export function lintCopy(source, file) {
  const allowed = new Set([...source.matchAll(/<!--\s*lint-allow:\s*([\w ,-]+?)\s*-->/g)].flatMap((m) => m[1].split(/[ ,]+/).map((s) => s.toLowerCase())));
  const text = visibleText(source);
  const errors = [], warnings = [];
  for (const m of text.matchAll(BANNED_RE)) {
    if (!allowed.has(m[1].toLowerCase())) errors.push(`${file}: banned word "${m[1]}" (…${text.slice(Math.max(0, m.index - 30), m.index + 30).trim()}…)`);
  }
  for (const [re, label] of WARN) for (const m of text.matchAll(re)) warnings.push(`${file}: ${label}: "${m[0]}"`);
  const dashes = (text.match(/—/g) || []).length;
  if (dashes) warnings.push(`${file}: ${dashes} em dash${dashes > 1 ? 'es' : ''}. Use a full stop or a comma.`);
  const needs = (source.match(/\[NEEDS:[^\]]*\]/g) || []);
  return { errors, warnings, needs };
}
