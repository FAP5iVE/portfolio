// One place that turns the public CV data into HTML sections. The web page and both PDFs use it,
// so the three can never drift apart. Section order is the only thing that differs between variants.
import { esc, niceDate } from './util.js';

export const ORDER = {
  industry: ['profile', 'experience', 'projects', 'skills', 'education', 'references'],
  academic: ['profile', 'education', 'projects', 'experience', 'skills', 'references'],
};

const dates = (a, b) => `${niceDate(a)} to ${niceDate(b)}`;
const section = (h, inner) => `<section class="cv-section"><h2>${h}</h2><div>${inner}</div></section>`;

// base: '' on the website (links stay relative), the site address in a PDF (links must work anywhere).
export function cvBlocks(c, base = '') {
  return {
    profile: c.person.summary ? section('Profile', `<p class="cv-item">${esc(c.person.summary)}</p>`) : '',
    experience: section('Experience', c.experience.map((e) => `<div class="cv-item"><h3>${esc(e.role)}, ${esc(e.organisation)}</h3><p class="when">${dates(e.start, e.end)}</p><ul>${e.points.map((p) => `<li>${esc(p.text)}</li>`).join('')}</ul></div>`).join('')),
    projects: c.projects.length ? section('Projects', c.projects.map((p) => `<div class="cv-item"><h3>${p.path ? `<a href="${esc(base + p.path)}">${esc(p.name)}</a>` : esc(p.name)}</h3><p class="when">${esc(p.when)}</p><p>${esc(p.text)}</p></div>`).join('')) : '',
    skills: section('Skills', `<dl class="cv-skills">${c.skills.map((g) => `<div><dt>${esc(g.label)}</dt><dd>${g.items.map(esc).join(', ')}</dd></div>`).join('')}</dl>`),
    education: section('Education', c.education.map((e) => `<div class="cv-item"><h3>${esc(e.qualification)}</h3><p class="when">${esc(e.institution)}, ${e.start} to ${e.end}</p></div>`).join('')),
    references: section('References', `<p class="cv-item">${esc(c.references.text)}</p>`),
  };
}

export const cvSections = (c, variant = 'industry', base = '') => {
  const b = cvBlocks(c, base);
  return ORDER[variant].map((k) => b[k]).join('');
};

export const revisionsTable = (c) => section('Revisions', `<table class="cv-table"><thead><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">Change</th></tr></thead><tbody>${c.revisions.map((r) => `<tr><td>${esc(r.version)}</td><td>${r.date}</td><td>${esc(r.note)}</td></tr>`).join('')}</tbody></table>`);

// The full document Chrome prints to PDF. Fonts arrive as data URIs so printing needs no network and no server.
export function pdfDocument(c, variant, { css, fonts }) {
  const faces = fonts.map((f) => `@font-face{font-family:"${f.family}";src:url(data:font/woff2;base64,${f.data}) format("woff2");font-weight:${f.weight};font-style:${f.style}}`).join('');
  const last = c.revisions[c.revisions.length - 1];
  const link = (u) => `<a href="${esc(u)}">${esc(u.replace(/^https?:\/\/(www\.)?/, ''))}</a>`;
  const contact = [
    ['Email', `<a href="mailto:${esc(c.contact.email)}">${esc(c.contact.email)}</a>`],
    c.contact.phone ? ['Phone and WhatsApp', `<a href="tel:${esc(c.contact.phone.replace(/\s/g, ''))}">${esc(c.contact.phone)}</a>`] : null,
    ['Website', link(c.contact.website)],
    ['GitHub', link(c.contact.github)],
    ['LinkedIn', link(c.contact.linkedin)],
    ['Based in', esc(c.person.location)],
  ].filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(c.person.name)}, CV</title><style>${faces}${css}</style></head>
<body class="pdf"><header class="pdf-head"><h1>${esc(c.person.name)}</h1><p class="pdf-lede">${esc(c.person.headline)}</p><dl class="pdf-contact">${contact}</dl></header>
<main class="cv">${cvSections(c, variant, c.contact.website)}</main>
<p class="pdf-version">Version ${esc(last.version)}, ${niceDate(last.date)}. The latest version is at ${esc(c.contact.website.replace(/^https?:\/\//, ''))}/cv/</p></body></html>`;
}
