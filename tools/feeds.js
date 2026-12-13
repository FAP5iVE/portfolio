import { esc } from './util.js';

export function sitemap(site, pages) {
  const base = site.url.replace(/\/$/, '');
  const urls = pages.filter((p) => p.indexable).map((p) => `  <url><loc>${esc(base + p.url)}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function rss(site, posts, builtAt) {
  const base = site.url.replace(/\/$/, '');
  const items = posts.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(base + p.url)}</link>
      <guid isPermaLink="true">${esc(base + p.url)}</guid>
      <pubDate>${new Date(p.date + 'T08:00:00Z').toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Writing by ${esc(site.name)}</title>
    <link>${esc(base)}/writing/</link>
    <description>Decisions, arguments and notes from building software and systems in Malawi.</description>
    <language>${site.language}</language>
    <lastBuildDate>${builtAt.toUTCString()}</lastBuildDate>
    <atom:link href="${esc(base)}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

export const robots = (site) =>
  site.launched ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url.replace(/\/$/, '')}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n';

// Cloudflare reads this file. The CSP allows only our own files plus the one inline theme script, by hash.
export function headers(site, scriptHash) {
  const csp = [
    "default-src 'none'", `script-src 'self' 'sha256-${scriptHash}'`, "style-src 'self'", "img-src 'self'",
    "font-src 'self'", "connect-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'",
  ].join('; ');
  return `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()${site.launched ? '' : '\n  X-Robots-Tag: noindex, nofollow'}

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;
}
