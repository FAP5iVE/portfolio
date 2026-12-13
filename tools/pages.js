import { esc, niceDate } from './util.js';
import { render } from './template.js';
import { picture } from './images.js';
import { pulsePath, flatPath } from './pulse.js';
import { publicCv, pdfName } from './cv.js';

export const STATUS = { idea: 'Idea', prototype: 'Prototype', 'in use': 'In use', deployed: 'Deployed', archived: 'Archived' };
export const KIND = { software: 'Software', embedded: 'Embedded', infrastructure: 'Infrastructure' };
// "+265991974388" -> "+265 991 974 388", with non-breaking spaces so the number never wraps
const showPhone = (p) => p.replace(/^\+(\d{3})(\d{3})(\d{3})(\d{3})$/, '+$1&nbsp;$2&nbsp;$3&nbsp;$4');
const slug = (s) => s.replace(' ', '-');

const line = ({ d, width, height }) =>
  `<svg class="pulse" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;

const workRow = (w, h = 'h3') => `<li class="row" data-row-kind="${w.kind}"><span class="row-meta">${esc(w.year)}</span><div><${h} class="row-title"><a href="${w.url}">${esc(w.title)}</a></${h}><span class="row-sum">${esc(w.summary)}</span></div><span class="row-meta">${KIND[w.kind]}</span><span class="status" data-status="${slug(w.status)}">${STATUS[w.status]}</span></li>`;
const postRow = (p, h = 'h3') => `<li class="row"><time class="row-meta" datetime="${p.date}">${niceDate(p.date)}</time><div><${h} class="row-title"><a href="${p.url}">${esc(p.title)}</a></${h}><span class="row-sum">${esc(p.summary)}</span></div><span class="row-meta">${esc(p.certainty)}</span></li>`;
const list = (rows, cls = '') => `<ul class="rows ${cls}">${rows.join('')}</ul>`;

export function buildPages(ctx) {
  const { site, cv, work, posts, pages, images, pdfs, tpl } = ctx;
  const T = (name, vars) => render(tpl[name], vars, `templates/${name}.html`);
  const out = [];
  const add = (p) => out.push({ indexable: true, preload: 'ui', ...p });

  // Home
  const portraitFile = Object.keys(images).find((f) => /^portrait\./.test(f));
  if (portraitFile && !site.portraitAlt) throw new Error('data/site.json: a portrait image exists, so "portraitAlt" needs real alt text.');
  const portrait = portraitFile ? picture(images[portraitFile], site.portraitAlt, { eager: true, sizes: '(min-width: 52rem) 26rem, 22rem' }) : '';
  const reach = `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>${site.phone ? `<br><a href="tel:${esc(site.phone)}">${showPhone(site.phone)}</a>` : ''}${site.whatsapp ? `<br><a href="https://wa.me/${esc(site.whatsapp)}" rel="noopener">WhatsApp</a>` : ''}<br>Malawi, ${esc(site.timezone)}<br><button type="button" data-copy="${esc(site.email)}" hidden>Copy email</button>`;
  add({
    url: '/', kind: 'home', preload: 'display',
    title: `${site.name}, electronics and computer engineer`,
    description: `Portfolio, CV and writing of ${site.name}, an electronics and computer engineer building software and systems for Malawian institutions.`,
    body: T('home', {
      identity: site.identity, portrait, reach, build: site.strip.build, now: site.strip.now,
      pulse: line(pulsePath(site.handle)),
      work: work.length ? list(work.slice(0, 4).map((w) => workRow(w))) + `<p class="more"><a href="/work/">All work</a></p>` : `<p class="empty">Case studies are in progress. The first is SMS Malawi.</p>`,
      writing: posts.length ? list(posts.slice(0, 3).map((p) => postRow(p)), 'rows--writing') + `<p class="more"><a href="/writing/">All writing</a></p>` : `<p class="empty">The first post is in progress: how this site is built, with the real file sizes.</p>`,
    }),
  });

  // Work index
  const kinds = [...new Set(work.map((w) => w.kind))];
  const filters = kinds.length > 1 ? `<div class="filters" data-filters hidden role="group" aria-label="Filter by kind"><button type="button" data-kind="all" aria-pressed="true">All</button>${kinds.map((k) => `<button type="button" data-kind="${k}" aria-pressed="false">${KIND[k]}</button>`).join('')}</div>` : '';
  add({
    url: '/work/', kind: 'list', title: `Work | ${site.name}`,
    description: `Case studies of software, embedded and infrastructure projects by ${site.name}, with an honest status on each.`,
    body: T('list-page', { heading: 'Work', lede: 'What I have built, with the status of each project stated plainly.', filters, list: work.length ? list(work.map((w) => workRow(w, 'h2'))) : '<p class="empty">The first case study, SMS Malawi, is in progress.</p>' }),
  });
  for (const w of work) {
    const meta = [['Status', `<span class="status" data-status="${slug(w.status)}">${STATUS[w.status]}</span>`], ['Kind', KIND[w.kind]], ['Year', esc(w.year)],
      ...(w.stack?.length ? [['Stack', esc(w.stack.join(', '))]] : []),
      ...(w.repo ? [['Code', `<a href="${esc(w.repo)}" rel="noopener">Repository</a>`]] : []),
      ...(w.demo ? [['Demo', `<a href="${esc(w.demo)}" rel="noopener">Live demo</a>`]] : []),
      ...(w.video ? [['Video', `<a href="${esc(w.video)}" rel="noopener">Watch</a>`]] : [])]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    add({ url: w.url, kind: 'case', title: `${w.title} | ${site.name}`, description: w.summary, lastmod: w.updated, body: T('case', { title: w.title, summary: w.summary, meta, body: w.html }) });
  }

  // Writing
  add({
    url: '/writing/', kind: 'list', title: `Writing | ${site.name}`,
    description: 'Decisions and arguments from building software and systems in Malawi, each marked as built, tested, designed only or opinion.',
    body: T('list-page', { heading: 'Writing', lede: 'Decisions I made and arguments I hold. Each post says how certain it is: built, tested, designed only, or opinion.', filters: '', list: posts.length ? list(posts.map((p) => postRow(p, 'h2')), 'rows--writing') : '<p class="empty">The first post is in progress.</p>' }),
  });
  for (const p of posts) {
    add({
      url: p.url, kind: 'post', date: p.date, title: `${p.title} | ${site.name}`, description: p.summary, lastmod: p.date,
      body: T('post', { title: p.title, summary: p.summary, date: p.date, niceDate: niceDate(p.date), certainty: p.certainty, tags: (p.tags || []).map((t) => `<span>${esc(t)}</span>`).join(''), body: p.html }),
    });
  }

  // Markdown pages: About and Hire
  const reachBlock = `<h2>Contact</h2><ul><li>WhatsApp: <a href="https://wa.me/${esc(site.whatsapp)}" rel="noopener">${showPhone(site.phone)}</a></li><li>Phone: <a href="tel:${esc(site.phone)}">${showPhone(site.phone)}</a></li><li>Email: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li><li>LinkedIn: <a href="${esc(site.linkedin)}" rel="noopener">Fyaupi Guthrie Mwenelupembe</a></li></ul>`;
  for (const [key, extra] of [['about', ''], ['hire', reachBlock]]) {
    const pg = pages[key];
    add({ url: `/${key}/`, kind: key === 'about' ? 'about' : 'page', title: `${pg.title} | ${site.name}`, description: pg.summary, body: T('page', { title: pg.title, summary: pg.summary, body: pg.html + extra }) });
  }

  // CV
  const c = publicCv(cv);
  const dates = (a, b) => `${niceDate(a)} to ${niceDate(b)}`;
  const section = (h, inner) => `<section class="cv-section"><h2>${h}</h2><div>${inner}</div></section>`;
  const sections = [
    c.person.summary ? section('Profile', `<p class="cv-item">${esc(c.person.summary)}</p>`) : '',
    section('Experience', c.experience.map((e) => `<div class="cv-item"><h3>${esc(e.role)}, ${esc(e.organisation)}</h3><p class="when">${dates(e.start, e.end)}</p><ul>${e.points.map((p) => `<li>${esc(p.text)}</li>`).join('')}</ul></div>`).join('')),
    section('Education', c.education.map((e) => `<div class="cv-item"><h3>${esc(e.qualification)}</h3><p class="when">${esc(e.institution)}, ${e.start} to ${e.end}</p></div>`).join('')),
    section('Skills', `<dl class="cv-skills">${c.skills.map((g) => `<div><dt>${esc(g.label)}</dt><dd>${g.items.map(esc).join(', ')}</dd></div>`).join('')}</dl>`),
    section('References', `<p class="cv-item">${esc(c.references.text)}</p>`),
    section('Revisions', `<table class="cv-table"><thead><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">Change</th></tr></thead><tbody>${c.revisions.map((r) => `<tr><td>${esc(r.version)}</td><td>${r.date}</td><td>${esc(r.note)}</td></tr>`).join('')}</tbody></table>`),
  ].join('');
  const labels = { industry: 'Download CV, experience first (PDF)', academic: 'Download CV, education first (PDF)' };
  const actions = pdfs.map((v) => `<a class="btn" href="/cv/${pdfName(v)}" download>${labels[v]}</a>`).join('') + `<a class="btn" href="mailto:${esc(site.email)}">Email</a>`;
  add({ url: '/cv/', kind: 'page', title: `CV | ${site.name}`, description: `CV of ${site.name}: ICT and registration work, education and technical skills.`, body: T('cv', { headline: c.person.headline, actions, sections }) });

  // Colophon is written after weights are known.
  add({ url: '/colophon/', kind: 'page', title: `Colophon | ${site.name}`, description: 'How this site is built, what each page weighs, and what the line across the home page says.', late: (s) => colophon(s, site) });

  // 404
  add({ url: '/404.html', file: '404.html', kind: 'lost', indexable: false, title: `Page not found | ${site.name}`, description: 'This address does not lead to a page.', body: T('lost', { pulse: line(flatPath()) }) });
  return out;
}

function colophon(s, site) {
  const rows = s.pages.map((p) => `<tr><td><a href="${p.url}">${esc(p.url)}</a></td><td class="num">${p.kb}</td></tr>`).join('');
  return `<article class="wrap">
  <header class="page-head"><h1>Colophon</h1><p class="lede">How this site is made, in numbers you can check.</p></header>
  <div class="prose">
    <h2>Build</h2>
    <p>Plain HTML, one CSS file and one small script. A Node script in the repository turns Markdown and JSON into these pages. There is no framework, no tracking and no cookies. The build fails if a link is broken, an image has no alt text, or a banned word reaches a page.</p>
    <p>Built ${esc(s.builtDate)}. CSS: ${s.cssKb} KB. Script: ${s.jsKb} KB. Fonts: ${s.fontsKb} KB across five files. All sizes are transferred bytes (Brotli for text).</p>
    <h2>What each page weighs</h2>
    <table class="colophon-table"><thead><tr><th scope="col">Page</th><th scope="col">KB</th></tr></thead><tbody>${rows}</tbody></table>
    <h2>The line on the home page</h2>
    <p>It is the text ${esc(site.handle)} sent as a serial signal, the way a microcontroller sends a character over UART: one start bit, eight data bits with the lowest bit first, one stop bit. Each ten-bit group is one character. Read it left to right.</p>
    <h2>Type</h2>
    <p>Archivo for the name and the interface, Source Serif 4 for reading, Martian Mono for code and figures. All three are open licensed and served from this site.</p>
    <h2>Licence</h2>
    <p>The code is MIT licensed. The text and photographs are all rights reserved.</p>
  </div>
</article>`;
}
