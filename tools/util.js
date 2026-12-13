// Small helpers shared by the build modules.
export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export const slugify = (s) =>
  String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const kb = (bytes) => (bytes / 1000).toFixed(1);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2024-06-03" -> "3 Jun 2024"; "2022" -> "2022"; "2024-06" -> "Jun 2024"
export function niceDate(iso) {
  const m = String(iso).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/);
  if (!m) return String(iso);
  const [, y, mo, d] = m;
  return [d && Number(d), mo && MONTHS[Number(mo) - 1], y].filter(Boolean).join(' ');
}
