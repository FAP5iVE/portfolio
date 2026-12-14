import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

export const VARIANTS = ['industry', 'academic'];
export const pdfName = (v) => `fyaupi-guthrie-mwenelupembe-cv-${v}.pdf`;

// What visitors may see. Drops working notes and per-line source tags.
export function publicCv(cv) {
  const strip = (p) => ({ ...p, source: undefined, confirm: undefined });
  return {
    person: cv.person,
    contact: { email: cv.contact.email, phone: cv.contact.phone, whatsapp: cv.contact.whatsapp, website: cv.contact.website, github: cv.contact.github, linkedin: cv.contact.linkedin },
    projects: cv.projects || [],
    education: cv.education,
    experience: cv.experience.map((e) => ({ ...e, points: e.points.map((p) => strip(p)) })),
    skills: cv.skills.groups,
    references: cv.references,
    revisions: cv.revisions,
  };
}

const stable = (o) => JSON.stringify(o, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
export const cvHash = (cv) => createHash('sha256').update(stable(publicCv(cv))).digest('hex');

// A PDF is only trusted if the hash file beside it matches the data file it was made from.
export function checkPdfs(cv, dir, launched) {
  const want = cvHash(cv);
  const errors = [], warnings = [], present = [];
  for (const v of VARIANTS) {
    const pdf = `${dir}/${pdfName(v)}`;
    if (!existsSync(pdf)) { (launched ? errors : warnings).push(`CV PDF missing: ${pdf}. The PDFs are made in Milestone 3.`); continue; }
    const have = existsSync(`${pdf}.sha256`) ? readFileSync(`${pdf}.sha256`, 'utf8').trim() : '';
    if (have !== want) errors.push(`CV PDF out of date: ${pdf} was not made from the current data/cv.json. Run npm run cv:pdf.`);
    else present.push(v);
  }
  return { errors, warnings, present };
}
