import { bundle } from 'lightningcss';

// Browser floor: older low-cost Android WebViews and Safari 14. lightningcss rewrites newer
// syntax (nesting, light-dark(), modern colour) so the one CSS file still works there.
const v = (major) => major << 16;
export const TARGETS = { chrome: v(80), android: v(80), safari: v(14), firefox: v(78), samsung: v(12) };

export function buildCss(entry) {
  const { code, warnings } = bundle({ filename: entry, minify: true, targets: TARGETS });
  return { css: code.toString(), warnings };
}
