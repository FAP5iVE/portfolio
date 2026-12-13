// Reads the small front-matter block at the top of a Markdown file.
// Supports: key: text | key: true/false/null | key: [a, b, c]. One field per line.
const unquote = (s) => s.replace(/^(['"])(.*)\1$/, '$2');

function value(v) {
  v = v.trim();
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v === 'null' || v === '') return null;
  if (/^\[.*\]$/.test(v)) return v.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
  return unquote(v);
}

export function parse(src, file) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: front matter missing. Start the file with a --- block.`);
  const data = {};
  m[1].split(/\r?\n/).forEach((line, i) => {
    if (!line.trim() || line.trim().startsWith('#')) return;
    const kv = line.match(/^([A-Za-z][\w-]*):(.*)$/);
    if (!kv) throw new Error(`${file}:${i + 2}: cannot read "${line}". Use "key: value".`);
    data[kv[1]] = value(kv[2]);
  });
  return { data, body: m[2] };
}

export function need(data, file, fields) {
  for (const f of fields) if (data[f] == null || data[f] === '') throw new Error(`${file}: front matter needs "${f}".`);
}
