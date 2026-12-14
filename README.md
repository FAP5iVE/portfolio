# Milestone 3: CV PDFs

Unzip over your `portfolio` folder, replacing files when asked.

## What this adds

- Two downloadable CV PDFs, industry and academic, made from the same `data/cv.json` as the web CV page. A4, two pages each, tagged for screen readers, text selectable, about 224 KB each.
- A "Download CV" link on the CV page.
- A build check that refuses a PDF older than the CV data.
- Smart Door and Fan: year set to 2026; stack list now only names what you described.
- `docs/PENDING.md`: the running list of screenshots, photos and answers I still need.
- ERP case study: the test placeholder now names the five integration files marked "written, not run".

## Apply

```
npm run cv:pdf
npm run build
npm test
git add -A
git commit -m "Milestone 3: CV PDFs"
git push
```

`npm run cv:pdf` needs Chrome installed. The PDFs in this zip are already built, so you can skip it unless you edit `data/cv.json`. After any edit to that file, run it again and commit the PDFs.

Expected: build says `Built 9 pages` with one warning (placeholders). `npm test` shows 29 pass.
