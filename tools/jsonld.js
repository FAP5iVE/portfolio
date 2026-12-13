// One connected graph per page. Written into the HTML at build time, never injected by script.
// Every value here must match text the visitor can see on the site.
export function graph({ site, page }) {
  const base = site.url ? site.url.replace(/\/$/, '') : '';
  const abs = (p) => `${base}${p}`;
  const personId = `${base}/#person`;
  const nodes = [
    { '@type': 'WebSite', '@id': `${base}/#website`, url: abs('/'), name: site.name, inLanguage: site.language, author: { '@id': personId } },
    {
      '@type': 'Person', '@id': personId, name: site.name, alternateName: site.alternateName, url: abs('/'),
      jobTitle: site.jobTitle, sameAs: [site.github, site.linkedin].filter(Boolean),
      ...(page.portrait ? { image: abs(page.portrait) } : {}),
    },
  ];
  if (page.kind === 'about') {
    nodes.push({ '@type': 'ProfilePage', '@id': abs(page.url) + '#profile', url: abs(page.url), name: page.title, mainEntity: { '@id': personId } });
  }
  if (page.kind === 'post') {
    nodes.push({
      '@type': 'BlogPosting', '@id': abs(page.url) + '#post', headline: page.title, description: page.description,
      datePublished: page.date, url: abs(page.url), mainEntityOfPage: abs(page.url), inLanguage: site.language,
      author: { '@id': personId },
    });
  }
  if (page.kind === 'case' || page.kind === 'post') {
    const section = page.kind === 'case' ? ['Work', '/work/'] : ['Writing', '/writing/'];
    nodes.push({
      '@type': 'BreadcrumbList', '@id': abs(page.url) + '#crumbs',
      itemListElement: [['Home', '/'], section, [page.title, page.url]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export const jsonLdTag = (g) => `<script type="application/ld+json">${JSON.stringify(g).replace(/</g, '\\u003c')}</script>`;
