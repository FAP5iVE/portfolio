# Milestone 4: projects written from the repositories

Unzip over your `portfolio` folder and replace files when asked. Apply after the Milestone 3 zip.

## What this contains

- **Team work is labelled as team work** (see D24 in `docs/DECISIONS.md`). Smart Door and Fan, Baremetal OS and Pocket Budget no longer read as sole work, on the project pages, About, Hire and the CV.
- **Baremetal OS** case study, written from the code. It is an ARM64 kernel, not x86_64. Draft until you fill in your part.
- **Smart Door and Fan** page rewritten from the sketch in the repository. Draft.
- **PaStage** page now says what the repository contains. Draft.
- **Pocket Budget** and **StudyNotes** pages. Drafts.
- **CV:** Bachelor's degree (MUBAS, 2025 to 2028 expected) added; Baremetal OS and Android coursework added; both PDFs rebuilt (still two pages each).
- **About:** the study-direction section is replaced with what you are studying now.
- **docs/PENDING.md:** the updated list of what I still need.

Draft pages stay out of the public build, so the live site changes only on About, Hire and the CV.

## Apply

```
npm run build
npm test
git add -A
git commit -m "Milestone 4: projects from repositories, Bachelor's degree on CV"
git push
```

The PDFs in this zip are already built from this `data/cv.json`. If you edit that file, run `npm run cv:pdf` first.

Expected: `npm test` shows 29 pass. To read the draft pages locally run `node build.js --drafts --out preview` and open `preview/index.html`.
